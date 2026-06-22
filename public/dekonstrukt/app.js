document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('analyze-form');
    const urlInput = document.getElementById('url-input');
    const btn = document.getElementById('analyze-btn');
    const btnText = document.querySelector('.btn-text');
    const btnLoader = document.getElementById('btn-loader');
    const errorMsg = document.getElementById('error-message');
    const resultsContainer = document.getElementById('results-container');

    form.addEventListener('submit', async (e) => {
        e.submitter?.blur();
        e.preventDefault();
        
        const url = urlInput.value.trim();
        if (!url) return;

        // Reset UI
        errorMsg.classList.add('hidden');
        resultsContainer.classList.add('hidden');
        btn.disabled = true;
        btnText.classList.add('hidden');
        btnLoader.classList.remove('hidden');

        try {
            // Wysłanie requestu do Twojego lokalnego backendu na porcie 3000
            const response = await fetch('http://localhost:3000/api/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ url })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Wystąpił błąd podczas analizy.');
            }

            renderResults(data);

        } catch (error) {
            errorMsg.textContent = error.message === 'Failed to fetch' 
                ? 'Błąd połączenia. Upewnij się, że serwer backendowy (Node.js) jest włączony i działa na localhost:3000.' 
                : error.message;
            errorMsg.classList.remove('hidden');
        } finally {
            btn.disabled = false;
            btnText.classList.remove('hidden');
            btnLoader.classList.add('hidden');
        }
    });

    function renderResults(data) {
        // Status mapping
        const statusMap = {
            'danger': { label: 'Wysokie Ryzyko', class: 'status-danger' },
            'warning': { label: 'Ostrzeżenie', class: 'status-warning' },
            'success': { label: 'Wiarygodne', class: 'status-success' }
        };

        const statusInfo = statusMap[data.status] || statusMap['warning'];

        const tricksHtml = data.tricks_used.map(trick => `
            <div class="trick-item">
                <div class="trick-name">${trick.name}</div>
                <div class="trick-desc">${trick.description}</div>
            </div>
        `).join('');

        const factsHtml = data.dry_facts.map(fact => `
            <li>${fact}</li>
        `).join('');

        resultsContainer.innerHTML = `
            <div class="glass-card">
                <div class="verdict-header">
                    <span class="status-badge ${statusInfo.class}">${statusInfo.label}</span>
                    <h2 class="verdict-title">${data.verdict_title}</h2>
                </div>
                <p class="verdict-desc">${data.verdict_description}</p>
            </div>

            <div class="grid-2">
                <div class="glass-card">
                    <h3 class="section-title">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                        Oficjalna Wersja
                    </h3>
                    <p>${data.official_version}</p>
                </div>
                
                <div class="glass-card">
                    <h3 class="section-title">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                        Prawdziwy Motyw
                    </h3>
                    <p>${data.real_motive}</p>
                </div>
            </div>

            <div class="grid-2">
                <div class="glass-card">
                    <h3 class="section-title">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8" y2="9"></line></svg>
                        Twarde Fakty
                    </h3>
                    <ul class="fact-list">
                        ${factsHtml}
                    </ul>
                </div>

                <div class="glass-card">
                    <h3 class="section-title">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                        Techniki Manipulacji
                    </h3>
                    <div class="tricks-list">
                        ${tricksHtml}
                    </div>
                </div>
            </div>

            <div class="glass-card conclusion-card">
                <h3 class="section-title" style="justify-content: center;">Konkluzja</h3>
                <p class="conclusion-text">${data.conclusions}</p>
            </div>
        `;

        resultsContainer.classList.remove('hidden');
        
        // Smooth scroll to results
        setTimeout(() => {
            resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
});
