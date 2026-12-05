document.addEventListener('DOMContentLoaded', () => {
    const menuItems = [
        { label: 'Главная', id: 'main', isDefault: true },
        { label: 'Календарь', id: 'calendar' },
        { label: 'Результаты', id: 'results' },
        { label: 'Статистика', id: 'stats' },
        { label: 'Команды', id: 'teams' },
        { label: 'Пилоты', id: 'drivers' }
    ];

    const menuIcons = {
        calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/></svg>',
        results: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/></svg>',
        stats: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20v-6M9 20V9M14 20v-4M19 20V5"/><path d="M2 20h20"/></svg>',
        teams: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3Z"/><path d="m9 12.5 2 2 4.5-4.5"/></svg>',
        drivers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>'
    };

    const body = document.body;

    const navMenu = document.createElement('div');
    navMenu.className = 'main-menu';

    const logo = document.createElement('img');
    logo.src = 'Images/logo.png';
    logo.alt = 'F1 Logo';
    logo.className = 'menu-logo';
    logo.title = 'На главную';

    const seasonDiv = document.createElement('div');
    seasonDiv.className = 'season-title';
    const currentYear = new Date().getFullYear();
    seasonDiv.innerHTML = `Сезон <span>${currentYear}</span>`;

    const divider = document.createElement('hr');
    divider.className = 'menu-divider';

    const nav = document.createElement('nav');
    nav.className = 'menu-nav';

    menuItems.filter(item => !item.isDefault).forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'menu-item';
        btn.dataset.tab = item.id;
        btn.setAttribute('aria-label', item.label);
        btn.title = item.label;
        btn.innerHTML = `
            <span class="menu-icon" aria-hidden="true">${menuIcons[item.id] || ''}</span>
            <span class="menu-label">${item.label}</span>
        `;
        nav.appendChild(btn);
    });

    const contentArea = document.createElement('div');
    contentArea.className = 'content-area';
    contentArea.id = 'dataContainer';

    navMenu.appendChild(logo);
    navMenu.appendChild(seasonDiv);
    navMenu.appendChild(divider);
    navMenu.appendChild(nav);

    body.insertBefore(contentArea, body.firstChild);
    body.insertBefore(navMenu, body.firstChild);

    const allMenuButtons = document.querySelectorAll('.menu-item');
    const dataContainer = document.getElementById('dataContainer');

    function loadTabContent(tabId) {
        dataContainer.removeAttribute('style');
        dataContainer.innerHTML = '';

        const title = document.createElement('h2');

        switch (tabId) {
            case 'main':
                title.textContent = '🏁 Добро пожаловать в мир Formula 1!';
                if (typeof initMainPage === 'function') initMainPage(dataContainer);
                break;
            case 'calendar':
                title.textContent = '📅 Календарь сезона';
                if (typeof initCalendarPage === 'function') initCalendarPage(dataContainer);
                break;
            case 'results':
                title.textContent = '🏆 Результаты гонок';
                if (typeof initResultsPage === 'function') initResultsPage(dataContainer);
                break;
            case 'stats':
                title.textContent = '📊 Статистика';
                if (typeof initStatsPage === 'function') initStatsPage(dataContainer);
                break;
            case 'teams':
                title.textContent = '🏎️ Команды';
                if (typeof initTeamsPage === 'function') initTeamsPage(dataContainer);
                break;
            case 'drivers':
                title.textContent = '👨‍🚀 Пилоты';
                if (typeof initDriversPage === 'function') initDriversPage(dataContainer);
                break;
        }

        if (dataContainer.children.length === 0) {
            dataContainer.appendChild(title);
            const desc = document.createElement('p');
            desc.style.color = '#b0b0b0';
            desc.textContent = 'Контент для этой вкладки скоро появится.';
            dataContainer.appendChild(desc);
        }

        sessionStorage.setItem('activeF1Tab', tabId);
    }

    function setActiveButton(tabId) {
        allMenuButtons.forEach(btn => {
            const isActive = btn.dataset.tab === tabId;
            btn.classList.toggle('active', isActive);
            if (isActive) btn.setAttribute('aria-current', 'page');
            else btn.removeAttribute('aria-current');
        });
    }

	if (typeof calculateFastestLapsFromTracks === 'function') calculateFastestLapsFromTracks();
	if (typeof applySeasonStatsToDrivers === 'function') applySeasonStatsToDrivers();
	if (typeof applySeasonPolesToDrivers === 'function') applySeasonPolesToDrivers();
	if (typeof applySeasonDNFsToDrivers === 'function') applySeasonDNFsToDrivers();
	if (typeof applyDebutFromCareer === 'function') applyDebutFromCareer();
	if (typeof applyShortNames === 'function') applyShortNames();

    function navigateTo(tabId) {
        setActiveButton(tabId);
        loadTabContent(tabId);
    }

    allMenuButtons.forEach(button => {
        button.addEventListener('click', () => navigateTo(button.dataset.tab));
    });

    logo.addEventListener('click', () => navigateTo('main'));

    const savedTab = sessionStorage.getItem('activeF1Tab');
    const validTabs = menuItems.map(item => item.id);
    const initialTab = (savedTab && validTabs.includes(savedTab)) ? savedTab : 'main';

    setActiveButton(initialTab);
    loadTabContent(initialTab);

    window.scrollTo({ top: 0, behavior: 'instant' });
});