// --- Application State ---
let state = {
    activePage: 'Teams',
    teams: [],
    fixtures: [],
    editingTeam: null,
};

// --- API Configuration ---
const API_BASE_URL = 'http://localhost:3000/api';

// --- API Functions ---
async function fetchTeams() {
    try {
        const response = await fetch(`${API_BASE_URL}/teams`);
        if (!response.ok) throw new Error('Failed to fetch teams');
        return await response.json();
    } catch (error) {
        console.error('Error fetching teams:', error);
        return [];
    }
}

async function createTeam(teamData) {
    try {
        const response = await fetch(`${API_BASE_URL}/teams`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(teamData)
        });
        if (!response.ok) throw new Error('Failed to create team');
        return await response.json();
    } catch (error) {
        console.error('Error creating team:', error);
        throw error;
    }
}

async function updateTeam(teamId, teamData) {
    try {
        const response = await fetch(`${API_BASE_URL}/teams/${teamId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(teamData)
        });
        if (!response.ok) throw new Error('Failed to update team');
        return await response.json();
    } catch (error) {
        console.error('Error updating team:', error);
        throw error;
    }
}

async function deleteTeam(teamId) {
    try {
        const response = await fetch(`${API_BASE_URL}/teams/${teamId}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete team');
        return await response.json();
    } catch (error) {
        console.error('Error deleting team:', error);
        throw error;
    }
}

async function fetchFixtures() {
    try {
        const response = await fetch(`${API_BASE_URL}/fixtures`);
        if (!response.ok) throw new Error('Failed to fetch fixtures');
        return await response.json();
    } catch (error) {
        console.error('Error fetching fixtures:', error);
        return [];
    }
}

async function generateFixtures() {
    try {
        const response = await fetch(`${API_BASE_URL}/fixtures/generate`, {
            method: 'POST'
        });
        if (!response.ok) throw new Error('Failed to generate fixtures');
        return await response.json();
    } catch (error) {
        console.error('Error generating fixtures:', error);
        throw error;
    }
}

async function updateFixtureScore(fixtureId, score1, score2) {
    try {
        const response = await fetch(`${API_BASE_URL}/fixtures/${fixtureId}/score`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ score1, score2 })
        });
        if (!response.ok) throw new Error('Failed to update score');
        return await response.json();
    } catch (error) {
        console.error('Error updating score:', error);
        throw error;
    }
}

async function editFixture(fixtureId) {
    try {
        const response = await fetch(`${API_BASE_URL}/fixtures/${fixtureId}/edit`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Failed to edit fixture');
        return await response.json();
    } catch (error) {
        console.error('Error editing fixture:', error);
        throw error;
    }
}

async function fetchStandings() {
    try {
        const response = await fetch(`${API_BASE_URL}/standings`);
        if (!response.ok) throw new Error('Failed to fetch standings');
        return await response.json();
    } catch (error) {
        console.error('Error fetching standings:', error);
        return [];
    }
}

// --- SVG Icons ---
const icons = {
    Users: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    Calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>`,
    BarChart: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>`,
    FileText: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>`,
    Plus: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><line x1="12" x2="12" y1="5" y2="19" /><line x1="5" x2="19" y1="12" y2="12" /></svg>`,
    Trash: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" x2="10" y1="11" y2="17"></line><line x1="14" x2="14" y1="11" y2="17"></line></svg>`,
    Edit: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
    X: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>`,
};

// --- Page Template Generation ---
const Page = (title, actionsHTML, contentHTML) => `
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-3xl font-bold text-slate-800">${title}</h2>
            <div>${actionsHTML}</div>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-sm">
            ${contentHTML}
        </div>
    </div>`;

// --- Rendering Functions ---
function renderHeader() {
    const navItems = ["Teams", "Fixtures", "Standings", "Reports"];
    const navIcons = { Teams: icons.Users, Fixtures: icons.Calendar, Standings: icons.BarChart, Reports: icons.FileText };

    const navLinksHTML = navItems.map(item => `
        <a href="#" data-page="${item}" class="nav-link flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${state.activePage === item ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-100'}">
            ${navIcons[item]} ${item}
        </a>
    `).join('');

    const headerHTML = `
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center py-4">
                <h1 class="text-2xl font-bold text-slate-800">🏆 TOURNAMENT MANAGEMENT SYSTEM</h1>
                <nav class="hidden md:flex space-x-1">${navLinksHTML}</nav>
            </div>
        </div>`;
    document.getElementById('header').innerHTML = headerHTML;
}

function renderTeamsPage() {
    const actions = `<button id="add-team-btn" class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-sm">${icons.Plus} Add New Team</button>`;
    
    let content;
    if (state.teams.length > 0) {
        const teamCards = state.teams.map(team => `
            <div class="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
                <div>
                    <h3 class="text-xl font-bold text-slate-800">${team.name}</h3>
                    <ul class="mt-3 space-y-1 text-slate-600 text-sm">
                        ${team.players.map(p => `<li class="pl-2">- ${p.name}</li>`).join('')}
                    </ul>
                </div>
                <div class="flex gap-2 mt-4 pt-3 border-t border-slate-200">
                    <button data-team-id="${team.id}" class="edit-team-btn text-sm bg-slate-200 text-slate-700 px-3 py-1 rounded-md hover:bg-slate-300 flex items-center gap-1 transition-colors">${icons.Edit} Edit</button>
                    <button data-team-id="${team.id}" class="delete-team-btn text-sm bg-red-100 text-red-700 px-3 py-1 rounded-md hover:bg-red-200 flex items-center gap-1 transition-colors">${icons.Trash} Delete</button>
                </div>
            </div>`).join('');
        content = `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${teamCards}</div>`;
    } else {
        content = `<p class="text-center text-slate-500 col-span-full">No teams yet. Click "Add New Team" to get started.</p>`;
    }

    document.getElementById('main-content').innerHTML = Page("League Teams", actions, content);
}

function renderFixturesPage() {
    const actions = `<button id="generate-fixtures-btn" class="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-green-700 transition-colors shadow-sm">Generate Fixtures</button>`;

    let content;
    if (state.fixtures.length === 0) {
        content = `<p class="text-center text-slate-500 py-8">No fixtures generated. Add at least two teams and click "Generate Fixtures".</p>`;
    } else {
        const fixtureCards = state.fixtures.map(f => {
            const isEditing = f.status === 'pending';
            const scoreInputs = `
                <input type="number" data-fixture-id="${f.id}" name="score1" value="${f.score1 !== null ? f.score1 : ''}" class="w-16 text-center border-slate-300 rounded-md p-1 shadow-sm focus:ring-blue-500 focus:border-blue-500 score-input" />
                <span class="text-slate-400">-</span>
                <input type="number" data-fixture-id="${f.id}" name="score2" value="${f.score2 !== null ? f.score2 : ''}" class="w-16 text-center border-slate-300 rounded-md p-1 shadow-sm focus:ring-blue-500 focus:border-blue-500 score-input" />
            `;
            const scoreDisplay = `<span class="text-2xl font-bold text-slate-800">${f.score1} - ${f.score2}</span>`;

            return `
                <div class="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
                    <span class="font-bold text-slate-700 flex-1 text-right min-w-[120px]">${f.team1.name}</span>
                    <div class="flex items-center gap-2">${isEditing ? scoreInputs : scoreDisplay}</div>
                    <span class="font-bold text-slate-700 flex-1 text-left min-w-[120px]">${f.team2.name}</span>
                    <div class="w-full sm:w-auto flex justify-end">
                        ${isEditing ? 
                        `<button data-fixture-id="${f.id}" class="save-score-btn bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm">Save Score</button>` :
                        `<button data-fixture-id="${f.id}" class="edit-score-btn bg-slate-200 text-slate-700 px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-slate-300 transition-colors">Edit</button>`
                        }
                    </div>
                </div>`;
        }).join('');
        content = `<div class="space-y-4">${fixtureCards}</div>`;
    }
    document.getElementById('main-content').innerHTML = Page("Match Fixtures", actions, content);
}

async function calculateStandings() {
    try {
        return await fetchStandings();
    } catch (error) {
        console.error('Error calculating standings:', error);
        return [];
    }
}

async function renderStandingsPage() {
    const standings = await calculateStandings();
    const headers = ['Pos', 'Team', 'P', 'W', 'D', 'L', 'GF', 'GA', 'GD', 'Pts'];
    const tableHead = `<thead><tr class="bg-slate-50">${headers.map(h => `<th class="p-3 font-semibold text-slate-600 text-sm ${h === 'Team' ? '' : 'text-center'}">${h}</th>`).join('')}</tr></thead>`;

    const tableBody = `<tbody>${standings.map((team, index) => `
        <tr class="border-b border-slate-200 hover:bg-slate-50">
            <td class="p-3 font-bold text-center text-slate-700">${index + 1}</td>
            <td class="p-3 font-medium text-blue-700">${team.name}</td>
            <td class="p-3 text-center text-slate-600">${team.played}</td>
            <td class="p-3 text-center text-slate-600">${team.wins}</td>
            <td class="p-3 text-center text-slate-600">${team.draws}</td>
            <td class="p-3 text-center text-slate-600">${team.losses}</td>
            <td class="p-3 text-center text-slate-600">${team.goalsFor}</td>
            <td class="p-3 text-center text-slate-600">${team.goalsAgainst}</td>
            <td class="p-3 text-center font-medium text-slate-800">${team.goalDifference}</td>
            <td class="p-3 font-bold text-center text-slate-800">${team.points}</td>
        </tr>`).join('')}</tbody>`;
    
    const content = `<div class="overflow-x-auto"><table class="w-full text-left">${tableHead}${tableBody}</table></div>`;
    document.getElementById('main-content').innerHTML = Page("Points Table & Standings", "", content);
}

async function renderReportsPage() {
    const actions = `<button id="print-report-btn" class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-sm">Print Report</button>`;
    const standings = await calculateStandings();
    const standingsHeaders = ['Pos', 'Team', 'P', 'W', 'D', 'L', 'GD', 'Pts'];
    const standingsTable = `
        <div class="overflow-x-auto border border-slate-200 rounded-lg">
            <table class="w-full text-left">
                <thead><tr class="bg-slate-50">${standingsHeaders.map(h => `<th class="p-2 border-b border-slate-200 text-sm">${h}</th>`).join('')}</tr></thead>
                <tbody>${standings.map((team, i) => `<tr class="border-b border-slate-200 last:border-b-0"><td class="p-2">${i + 1}</td><td class="p-2 font-medium">${team.name}</td><td class="p-2">${team.played}</td><td class="p-2">${team.wins}</td><td class="p-2">${team.draws}</td><td class="p-2">${team.losses}</td><td class="p-2">${team.goalDifference}</td><td class="p-2 font-bold">${team.points}</td></tr>`).join('')}</tbody>
            </table>
        </div>`;

    const results = state.fixtures.filter(f => f.status === 'played').map(f => `
        <div class="p-2 border border-slate-200 rounded-md flex justify-between items-center bg-slate-50">
            <span class="text-sm text-slate-600">${f.team1.name}</span>
            <span class="font-bold text-slate-800">${f.score1} - ${f.score2}</span>
            <span class="text-sm text-slate-600">${f.team2.name}</span>
        </div>`).join('');

    const content = `
        <div id="report-content">
            <h3 class="text-2xl font-bold mb-6 text-center text-slate-800">Tournament Report</h3>
            <section>
                <h4 class="text-xl font-semibold mb-3 mt-4 text-slate-700">Final Standings</h4>
                ${standingsTable}
            </section>
            <section>
                <h4 class="text-xl font-semibold mb-3 mt-8 text-slate-700">All Match Results</h4>
                <div class="space-y-2">${results}</div>
            </section>
        </div>`;
    document.getElementById('main-content').innerHTML = Page("Generate Reports", actions, content);
}

function renderModal() {
    const modal = document.getElementById('team-modal');
    if (state.editingTeam === undefined) { // Check if modal should be closed
        modal.classList.add('hidden');
        modal.innerHTML = '';
        return;
    }
    
    const isEditing = state.editingTeam !== null;
    const team = state.editingTeam;
    const title = isEditing ? 'Edit Team' : 'Add New Team';
    const name = isEditing ? team.name : '';
    const players = isEditing ? team.players.map(p => p.name).join(', ') : '';

    modal.innerHTML = `
        <div class="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md modal-content">
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-bold text-slate-800">${title}</h2>
                <button id="close-modal-btn" class="text-slate-400 hover:text-slate-600">${icons.X}</button>
            </div>
            <form id="team-form">
                <div class="mb-4">
                    <label for="teamName" class="block text-slate-700 font-semibold mb-2">Team Name</label>
                    <input id="teamName" type="text" value="${name}" class="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" required />
                </div>
                <div class="mb-6">
                    <label for="players" class="block text-slate-700 font-semibold mb-2">Players (comma separated)</label>
                    <textarea id="players" class="w-full p-2 border border-slate-300 rounded-lg h-32 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition" required>${players}</textarea>
                </div>
                <div class="flex justify-end gap-4">
                    <button type="button" id="cancel-modal-btn" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-lg font-semibold hover:bg-slate-200 transition-colors">Cancel</button>
                    <button type="submit" class="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-sm">Save Team</button>
                </div>
            </form>
        </div>`;
    modal.classList.remove('hidden');
}

// --- Main App Controller ---
async function renderApp() {
    renderHeader();
    
    // Load data from API
    if (state.activePage === 'Teams') {
        state.teams = await fetchTeams();
    } else if (state.activePage === 'Fixtures') {
        state.fixtures = await fetchFixtures();
    }
    
    const pageRenderers = {
        Teams: renderTeamsPage,
        Fixtures: renderFixturesPage,
        Standings: renderStandingsPage,
        Reports: renderReportsPage,
    };
    pageRenderers[state.activePage]();
    attachEventListeners();
}

// --- Event Handlers ---
function handleNavClick(e) {
    if (e.target.closest('.nav-link')) {
        e.preventDefault();
        state.activePage = e.target.closest('.nav-link').dataset.page;
        renderApp();
    }
}

function handleOpenModal(team = null) {
    state.editingTeam = team;
    renderModal();
    attachEventListeners();
}

function handleCloseModal() {
    state.editingTeam = undefined;
    renderModal();
    attachEventListeners();
}

async function handleSaveTeam(e) {
    e.preventDefault();
    const name = document.getElementById('teamName').value;
    const playersText = document.getElementById('players').value;
    const players = playersText.split(',').map(p => ({name: p.trim()})).filter(p => p.name);

    if (!name || players.length === 0) {
        alert('Please provide a team name and at least one player.');
        return;
    }

    try {
        if (state.editingTeam) {
            await updateTeam(state.editingTeam.id, { name, players });
        } else {
            await createTeam({ name, players });
        }
        handleCloseModal();
        await renderApp();
    } catch (error) {
        alert('Failed to save team. Please try again.');
        console.error('Save team error:', error);
    }
}

async function handleDeleteTeam(teamId) {
    if (confirm('Are you sure you want to delete this team and all its fixture data? This cannot be undone.')) {
        try {
            await deleteTeam(teamId);
            await renderApp();
        } catch (error) {
            alert('Failed to delete team. Please try again.');
            console.error('Delete team error:', error);
        }
    }
}

async function handleGenerateFixtures() {
    try {
        const result = await generateFixtures();
        state.fixtures = result.fixtures;
        alert('Fixtures generated successfully!');
        await renderApp();
    } catch (error) {
        alert('Failed to generate fixtures. Please try again.');
        console.error('Generate fixtures error:', error);
    }
}

async function handleUpdateScore(fixtureId, score1, score2) {
    try {
        await updateFixtureScore(fixtureId, score1, score2);
        await renderApp();
    } catch (error) {
        alert('Failed to update score. Please try again.');
        console.error('Update score error:', error);
    }
}

async function handleEditScore(fixtureId) {
    try {
        await editFixture(fixtureId);
        await renderApp();
    } catch (error) {
        alert('Failed to edit fixture. Please try again.');
        console.error('Edit fixture error:', error);
    }
}

function attachEventListeners() {
    // Header navigation
    document.getElementById('header').addEventListener('click', handleNavClick);

    // Page-specific buttons
    if (state.activePage === 'Teams') {
        document.getElementById('add-team-btn')?.addEventListener('click', () => handleOpenModal());
        document.querySelectorAll('.edit-team-btn').forEach(btn => btn.addEventListener('click', (e) => {
            const teamId = parseInt(e.currentTarget.dataset.teamId);
            const teamToEdit = state.teams.find(t => t.id === teamId);
            handleOpenModal(teamToEdit);
        }));
         document.querySelectorAll('.delete-team-btn').forEach(btn => btn.addEventListener('click', (e) => {
            const teamId = parseInt(e.currentTarget.dataset.teamId);
            handleDeleteTeam(teamId);
        }));
    }
    
    if (state.activePage === 'Fixtures') {
        document.getElementById('generate-fixtures-btn')?.addEventListener('click', handleGenerateFixtures);
        document.querySelectorAll('.save-score-btn').forEach(btn => btn.addEventListener('click', (e) => {
            const fixtureId = e.currentTarget.dataset.fixtureId;
            const score1 = document.querySelector(`input[name="score1"][data-fixture-id="${fixtureId}"]`).value;
            const score2 = document.querySelector(`input[name="score2"][data-fixture-id="${fixtureId}"]`).value;
            if(score1 === '' || score2 === '') {
                alert('Please enter scores for both teams.');
                return;
            }
            handleUpdateScore(fixtureId, score1, score2);
        }));
        document.querySelectorAll('.edit-score-btn').forEach(btn => btn.addEventListener('click', e => {
            handleEditScore(e.currentTarget.dataset.fixtureId);
        }));
    }
    
    if (state.activePage === 'Reports') {
        document.getElementById('print-report-btn')?.addEventListener('click', () => window.print());
    }

    // Modal listeners (if modal is open)
    if (document.getElementById('team-form')) {
        document.getElementById('team-form').addEventListener('submit', handleSaveTeam);
        document.getElementById('close-modal-btn').addEventListener('click', handleCloseModal);
        document.getElementById('cancel-modal-btn').addEventListener('click', handleCloseModal);
    }
}

// --- Initial Load ---
document.addEventListener('DOMContentLoaded', renderApp);

