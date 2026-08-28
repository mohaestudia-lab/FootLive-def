let currentFilter = 'all';

document.addEventListener("DOMContentLoaded", () => {
    fetchMatches();
});

function fetchMatches() {
    fetch('/api/matches')
        .then(response => response.json())
        .then(data => renderMatches(data))
        .catch(err => console.error(err));
}

function filterMatches(filter) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    fetch('/api/matches')
        .then(res => res.json())
        .then(data => {
            const filtered = data.filter(m => filter === 'all' || m.status === filter);
            renderMatches(filtered);
        });
}

function renderMatches(matches) {
    const container = document.getElementById('matches-container');
    container.innerHTML = '';

    if (matches.length === 0) {
        container.innerHTML = '<div class="loading">No hay partidos en esta categoría.</div>';
        return;
    }

    matches.forEach(match => {
        const card = document.createElement('div');
        card.className = 'match-card';

        let statusClass = match.status === 'live' ? 'status-live' : 'status-finished';
        let statusText = match.status === 'live' ? `🔴 ${match.minute}` : match.minute;

        card.innerHTML = `
            <div class="team home"><span class="team-name">${match.home}</span></div>
            <div class="score-container">
                <div class="score">${match.homeScore} - ${match.awayScore}</div>
                <div class="match-status ${statusClass}">${statusText}</div>
            </div>
            <div class="team away"><span class="team-name">${match.away}</span></div>
        `;

        container.appendChild(card);
    });
}