# Tournament Management System with MySQL

A full-stack football tournament management system with MySQL database integration.

## Features

- **Team Management**: Add, edit, and delete teams with players
- **Fixture Generation**: Automatically generate round-robin fixtures
- **Score Management**: Update match scores and track results
- **Standings**: Real-time points table with goal difference
- **Reports**: Generate tournament reports and standings

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up MySQL Database**
   - Create a MySQL database named `tournament_db`
   - Update database credentials in `config.js`:
     ```javascript
     const config = {
         host: 'localhost',
         user: 'your_username',
         password: 'your_password',
         database: 'tournament_db',
         port: 3306
     };
     ```

3. **Start the Server**
   ```bash
   npm start
   ```

4. **Access the Application**
   - Open your browser and go to `http://localhost:3000`
   - The application will automatically create the required database tables

## API Endpoints

### Teams
- `GET /api/teams` - Get all teams with players
- `POST /api/teams` - Create a new team
- `PUT /api/teams/:id` - Update a team
- `DELETE /api/teams/:id` - Delete a team

### Fixtures
- `GET /api/fixtures` - Get all fixtures
- `POST /api/fixtures/generate` - Generate fixtures for all teams
- `PUT /api/fixtures/:id/score` - Update fixture score
- `PUT /api/fixtures/:id/edit` - Set fixture to pending for editing

### Standings
- `GET /api/standings` - Get current standings

## Database Schema

### Teams Table
```sql
CREATE TABLE teams (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Players Table
```sql
CREATE TABLE players (
    id INT AUTO_INCREMENT PRIMARY KEY,
    team_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (team_id) REFERENCES teams(id) ON DELETE CASCADE
);
```

### Fixtures Table
```sql
CREATE TABLE fixtures (
    id VARCHAR(255) PRIMARY KEY,
    team1_id INT NOT NULL,
    team2_id INT NOT NULL,
    score1 INT DEFAULT NULL,
    score2 INT DEFAULT NULL,
    status ENUM('pending', 'played') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (team1_id) REFERENCES teams(id) ON DELETE CASCADE,
    FOREIGN KEY (team2_id) REFERENCES teams(id) ON DELETE CASCADE
);
```

## Development

For development with auto-restart:
```bash
npm run dev
```

## File Structure

```
project/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── app.js             # Frontend JavaScript
├── server.js          # Express server
├── database.js        # Database connection and initialization
├── config.js          # Database configuration
├── package.json       # Dependencies and scripts
└── README.md          # This file
```

## Troubleshooting

1. **Database Connection Issues**
   - Verify MySQL is running
   - Check database credentials in `config.js`
   - Ensure the database `tournament_db` exists

2. **Port Already in Use**
   - Change the PORT in `server.js` or set environment variable
   - Kill any process using port 3000

3. **CORS Issues**
   - The server includes CORS middleware for cross-origin requests
   - Ensure the frontend is served from the same domain or configure CORS properly

## License

MIT License




