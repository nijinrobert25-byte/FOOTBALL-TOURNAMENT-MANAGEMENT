const express = require('express');
const cors = require('cors');
const path = require('path');
const { pool, testConnection, initializeDatabase } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files from current directory

// Routes

// Get all teams with their players
app.get('/api/teams', async (req, res) => {
    try {
        const [teams] = await pool.execute(`
            SELECT t.*, 
                   GROUP_CONCAT(p.name) as player_names,
                   GROUP_CONCAT(p.id) as player_ids
            FROM teams t 
            LEFT JOIN players p ON t.id = p.team_id 
            GROUP BY t.id, t.name, t.created_at, t.updated_at
            ORDER BY t.name
        `);

        const formattedTeams = teams.map(team => ({
            id: team.id,
            name: team.name,
            players: team.player_names ? 
                team.player_names.split(',').map((name, index) => ({
                    id: team.player_ids.split(',')[index],
                    name: name.trim()
                })) : []
        }));

        res.json(formattedTeams);
    } catch (error) {
        console.error('Error fetching teams:', error);
        res.status(500).json({ error: 'Failed to fetch teams' });
    }
});

// Create a new team
app.post('/api/teams', async (req, res) => {
    try {
        const { name, players } = req.body;

        if (!name || !players || players.length === 0) {
            return res.status(400).json({ error: 'Team name and at least one player required' });
        }

        // Start transaction
        const connection = await pool.getConnection();
        await connection.beginTransaction();

        try {
            // Insert team
            const [teamResult] = await connection.execute(
                'INSERT INTO teams (name) VALUES (?)',
                [name]
            );
            const teamId = teamResult.insertId;

            // Insert players
            for (const player of players) {
                await connection.execute(
                    'INSERT INTO players (team_id, name) VALUES (?, ?)',
                    [teamId, player.name]
                );
            }

            await connection.commit();
            connection.release();

            res.json({ 
                id: teamId, 
                name, 
                players,
                message: 'Team created successfully' 
            });
        } catch (error) {
            await connection.rollback();
            connection.release();
            throw error;
        }
    } catch (error) {
        console.error('Error creating team:', error);
        res.status(500).json({ error: 'Failed to create team' });
    }
});

// Update a team
app.put('/api/teams/:id', async (req, res) => {
    try {
        const teamId = req.params.id;
        const { name, players } = req.body;

        if (!name || !players || players.length === 0) {
            return res.status(400).json({ error: 'Team name and at least one player required' });
        }

        const connection = await pool.getConnection();
        await connection.beginTransaction();

        try {
            // Update team name
            await connection.execute(
                'UPDATE teams SET name = ? WHERE id = ?',
                [name, teamId]
            );

            // Delete existing players
            await connection.execute(
                'DELETE FROM players WHERE team_id = ?',
                [teamId]
            );

            // Insert new players
            for (const player of players) {
                await connection.execute(
                    'INSERT INTO players (team_id, name) VALUES (?, ?)',
                    [teamId, player.name]
                );
            }

            await connection.commit();
            connection.release();

            res.json({ 
                id: teamId, 
                name, 
                players,
                message: 'Team updated successfully' 
            });
        } catch (error) {
            await connection.rollback();
            connection.release();
            throw error;
        }
    } catch (error) {
        console.error('Error updating team:', error);
        res.status(500).json({ error: 'Failed to update team' });
    }
});

// Delete a team
app.delete('/api/teams/:id', async (req, res) => {
    try {
        const teamId = req.params.id;

        const connection = await pool.getConnection();
        await connection.beginTransaction();

        try {
            // Delete related fixtures first
            await connection.execute(
                'DELETE FROM fixtures WHERE team1_id = ? OR team2_id = ?',
                [teamId, teamId]
            );

            // Delete team (players will be deleted by CASCADE)
            await connection.execute(
                'DELETE FROM teams WHERE id = ?',
                [teamId]
            );

            await connection.commit();
            connection.release();

            res.json({ message: 'Team deleted successfully' });
        } catch (error) {
            await connection.rollback();
            connection.release();
            throw error;
        }
    } catch (error) {
        console.error('Error deleting team:', error);
        res.status(500).json({ error: 'Failed to delete team' });
    }
});

// Get all fixtures
app.get('/api/fixtures', async (req, res) => {
    try {
        const [fixtures] = await pool.execute(`
            SELECT f.*, 
                   t1.name as team1_name,
                   t2.name as team2_name
            FROM fixtures f
            JOIN teams t1 ON f.team1_id = t1.id
            JOIN teams t2 ON f.team2_id = t2.id
            ORDER BY f.created_at
        `);

        const formattedFixtures = fixtures.map(fixture => ({
            id: fixture.id,
            team1: { id: fixture.team1_id, name: fixture.team1_name },
            team2: { id: fixture.team2_id, name: fixture.team2_name },
            score1: fixture.score1,
            score2: fixture.score2,
            status: fixture.status
        }));

        res.json(formattedFixtures);
    } catch (error) {
        console.error('Error fetching fixtures:', error);
        res.status(500).json({ error: 'Failed to fetch fixtures' });
    }
});

// Generate fixtures
app.post('/api/fixtures/generate', async (req, res) => {
    try {
        const [teams] = await pool.execute('SELECT id, name FROM teams ORDER BY id');
        
        if (teams.length < 2) {
            return res.status(400).json({ error: 'Need at least 2 teams to generate fixtures' });
        }

        // Clear existing fixtures
        await pool.execute('DELETE FROM fixtures');

        // Generate new fixtures
        const fixtures = [];
        for (let i = 0; i < teams.length; i++) {
            for (let j = i + 1; j < teams.length; j++) {
                const fixtureId = `${teams[i].id}-${teams[j].id}`;
                await pool.execute(
                    'INSERT INTO fixtures (id, team1_id, team2_id, score1, score2, status) VALUES (?, ?, ?, NULL, NULL, "pending")',
                    [fixtureId, teams[i].id, teams[j].id]
                );
                fixtures.push({
                    id: fixtureId,
                    team1: { id: teams[i].id, name: teams[i].name },
                    team2: { id: teams[j].id, name: teams[j].name },
                    score1: null,
                    score2: null,
                    status: 'pending'
                });
            }
        }

        res.json({ fixtures, message: 'Fixtures generated successfully' });
    } catch (error) {
        console.error('Error generating fixtures:', error);
        res.status(500).json({ error: 'Failed to generate fixtures' });
    }
});

// Update fixture score
app.put('/api/fixtures/:id/score', async (req, res) => {
    try {
        const fixtureId = req.params.id;
        const { score1, score2 } = req.body;

        if (score1 === null || score2 === null || score1 === '' || score2 === '') {
            return res.status(400).json({ error: 'Both scores are required' });
        }

        await pool.execute(
            'UPDATE fixtures SET score1 = ?, score2 = ?, status = "played" WHERE id = ?',
            [parseInt(score1), parseInt(score2), fixtureId]
        );

        res.json({ message: 'Score updated successfully' });
    } catch (error) {
        console.error('Error updating score:', error);
        res.status(500).json({ error: 'Failed to update score' });
    }
});

// Edit fixture score (set back to pending)
app.put('/api/fixtures/:id/edit', async (req, res) => {
    try {
        const fixtureId = req.params.id;

        await pool.execute(
            'UPDATE fixtures SET status = "pending" WHERE id = ?',
            [fixtureId]
        );

        res.json({ message: 'Fixture set to pending for editing' });
    } catch (error) {
        console.error('Error editing fixture:', error);
        res.status(500).json({ error: 'Failed to edit fixture' });
    }
});

// Get standings
app.get('/api/standings', async (req, res) => {
    try {
        const [teams] = await pool.execute('SELECT id, name FROM teams');
        const [fixtures] = await pool.execute(`
            SELECT team1_id, team2_id, score1, score2, status 
            FROM fixtures 
            WHERE status = 'played'
        `);

        // Calculate standings
        let stats = teams.map(team => ({
            id: team.id,
            name: team.name,
            played: 0,
            wins: 0,
            draws: 0,
            losses: 0,
            goalsFor: 0,
            goalsAgainst: 0,
            goalDifference: 0,
            points: 0
        }));

        fixtures.forEach(fixture => {
            const team1Stat = stats.find(s => s.id === fixture.team1_id);
            const team2Stat = stats.find(s => s.id === fixture.team2_id);

            if (team1Stat && team2Stat) {
                team1Stat.played++;
                team2Stat.played++;
                team1Stat.goalsFor += fixture.score1;
                team1Stat.goalsAgainst += fixture.score2;
                team2Stat.goalsFor += fixture.score2;
                team2Stat.goalsAgainst += fixture.score1;

                if (fixture.score1 > fixture.score2) {
                    team1Stat.wins++;
                    team2Stat.losses++;
                    team1Stat.points += 3;
                } else if (fixture.score1 < fixture.score2) {
                    team2Stat.wins++;
                    team1Stat.losses++;
                    team2Stat.points += 3;
                } else {
                    team1Stat.draws++;
                    team2Stat.draws++;
                    team1Stat.points++;
                    team2Stat.points++;
                }
            }
        });

        stats.forEach(stat => {
            stat.goalDifference = stat.goalsFor - stat.goalsAgainst;
        });

        const standings = stats.sort((a, b) => 
            b.points - a.points || 
            b.goalDifference - a.goalDifference || 
            b.goalsFor - a.goalsFor
        );

        res.json(standings);
    } catch (error) {
        console.error('Error calculating standings:', error);
        res.status(500).json({ error: 'Failed to calculate standings' });
    }
});

// Start server
async function startServer() {
    try {
        // Test database connection
        const connected = await testConnection();
        if (!connected) {
            console.log('Please check your MySQL configuration and try again.');
            process.exit(1);
        }

        // Initialize database tables
        await initializeDatabase();

        // Start the server
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📊 Tournament Management System with MySQL`);
            console.log(`🔗 API endpoints available at http://localhost:${PORT}/api/`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();




