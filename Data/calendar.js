const calendarData = [
	{   id: "gp1",   name: "Гран-при Австралии",
		track: "albert_park",
		tires: "345",
		date: "2026-03-08 12:00",
		quali: "2026-03-08 12:00",
		sprint: " ",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "6960236e7f57887b2316a25dd9ad6129",
		recordingRace: "e4b5c6dbf25fb77f19857c95f8f68fed"
	},
	{   id: "gp2",   name: "Гран-при Китая",
		track: "shanghai",
		tires: "234",
		date: "2026-03-15 15:00",
		quali: "2026-03-15 15:00",
		sprint: "2026-03-15 15:00",
		hasSprint: true,
		canceled: false,
		recordingSprint: "c97a245ec2075f547585ee46fb0b7947",
		recordingQuali: "974ccb5f44c925a0f2b9c65b4193a451",
		recordingRace: "1b2a3318f7b26bdba83e2dccace26581"
	},
	{   id: "gp3",   name: "Гран-при Японии",
		track: "suzuka",
		tires: "123",
		date: "2026-03-29 13:00",
		quali: "2026-03-29 13:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "9484c998fdfa7a5aad001d2f4bdd186d",
		recordingRace: "ff53fc2420988cd43f27da8934f12197"
	},
	{   id: "gp4",   name: "Гран-при Саудовской Аравии",
		track: "jeddah",
		tires: "",
		date: "2026-04-20 01:00",
		quali: "2026-04-20 01:00",
		sprint: "2026-04-20 01:00",
		hasSprint: false,
		canceled: true,
		recordingSprint: "",
		recordingQuali: "",
		recordingRace: ""
	},
	{   id: "gp5",   name: "Гран-при Майами",
		track: "miami",
		tires: "345",
		date: "2026-05-04 01:00",
		quali: "2026-05-04 01:00",
		sprint: "2026-05-04 01:00",
		hasSprint: true,
		canceled: false,
		recordingSprint: "7405c5689ace1a1c15f0c58711c237da",
		recordingQuali: "b6d8a3074dde43949e8c0b1b7271b7d6",
		recordingRace: "50e6c76520bda41be8fa988abad179b7"
	},
	{   id: "gp6",   name: "Гран-при Канады",
		track: "villeneuve",
		tires: "345",
		date: "2026-05-25 04:00",
		quali: "2026-05-25 04:00",
		sprint: "2026-05-25 04:00",
		hasSprint: true,
		canceled: false,
		recordingSprint: "4bfd51210b2a70cf6c6c0b5a667febf9",
		recordingQuali: "50242940e53dbf629deb894e11c1714f",
		recordingRace: "3605445bf5253a55b0bb730ebdf15ed4"
	},
	{   id: "gp7",   name: "Гран-при Монако",
		track: "monaco",
		tires: "345",
		date: "2026-06-07 21:00",
		quali: "2026-06-07 21:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "900e9f871e92589072fb0eb4543350b1",
		recordingRace: "570b668dd22c7852b71d75368135d6ad"
	},
	{   id: "gp8",   name: "Гран-при Барселоны-Каталунии",
		track: "catalunya",
		tires: "234",
		date: "2026-06-14 21:00",
		quali: "2026-06-14 21:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "f9b02523c3c682f85bbf7d909d1d7de6",
		recordingRace: "4673f9e72b68ef8625d247f7be56e03f"
	},
	{   id: "gp9",   name: "Гран-при Австрии",
		track: "red_bull_ring",
		tires: "345",
		date: "2026-06-28 21:00",
		quali: "2026-06-28 21:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "8bafae8a922a70f144975afdb384a5ad",
		recordingRace: "93872a6f003e17a18e5b3a2dfe5e30aa"
	},
	{   id: "gp10", name: "Гран-при Великобритании",
		track: "silverstone",
		tires: "123",
		date: "2026-07-05 22:00",
		quali: "2026-07-05 22:00",
		sprint: "2026-07-05 22:00",
		hasSprint: true,
		canceled: false,
		recordingSpecRace: "ce35dcfe1eca3c8a3dbaf3f321341fa6",
		recordingSprint: "53e7a054d3896eed535a9f0932aa3e1c",
		recordingQuali: "a43d3aa32d5307ddefc25e34275e2256",
		recordingRace: "2f3456c89d8d66fdd7df10fbf46a7348",
	},
	{   id: "gp11", name: "Гран-при Бельгии",
		track: "spa",
		tires: "234",
		date: "2026-07-19 21:00",
		quali: "2026-07-19 21:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "",
		recordingRace: ""
	},
	{   id: "gp12", name: "Гран-при Венгрии",
		track: "hungaroring",
		tires: "345",
		date: "2026-07-26 21:00",
		quali: "2026-07-26 21:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "55ded792e68ca0eae882078b50c05f7a",
		recordingRace: "8d838029ed38ee3be92af7472ac078f4"
	},
	{   id: "gp13", name: "Гран-при Нидерландов",
		track: "zandvoort",
		tires: "234",
		date: "2026-08-23 21:00",
		quali: "2026-08-22 22:00",
		sprint: "2026-08-22 18:00",
		hasSprint: true,
		canceled: false,
		recordingSprint: "8a82e700974cd7656e070a10d258f974",
		recordingQuali: "",
		recordingRace: "8ef214ecabac601412ba3dd39d092856"
	},
	{   id: "gp14", name: "Гран-при Италии",
		track: "monza",
		tires: "345",
		date: "2026-09-06 21:00",
		quali: "2026-09-05 22:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "947e5f26a01dc1f74461bac2a76adff7",
		recordingRace: "eb09dde2c447571644a5aee3cf658b01"
	},
	{   id: "gp15", name: "Гран-при Испании",
		track: "madring",
		tires: "234",
		date: "2026-09-13 21:00",
		quali: "2026-09-12 22:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "2c73145b62f3d7a29e4dbff3b9b45536",
		recordingRace: "dea968131e206c790ac31e00db97a853"
	},
	{   id: "gp16", name: "Гран-при Азербайджана",
		track: "baku",
		tires: "345",
		date: "2026-09-26 19:00",
		quali: "2026-09-25 19:30",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "9bfb55b8695a022a73f35f1b86872177",
		recordingRace: "fee5bf375fa88b65d0223b38cd4f68a3"
	},
	{   id: "gp17", name: "Гран-при Бахрейна*",
		track: "sepang",
		tires: "234",
		date: "2026-10-04 15:00",
		quali: "2026-10-03 16:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "44e42c70a7b24c63acc6fea4cfef312c",
		recordingRace: "308b2cb20efbb4859040d342b6f59070"
	},
	{   id: "gp18", name: "Гран-при Сингапура",
		track: "marina_bay",
		tires: "345",
		date: "2026-10-11 20:00",
		quali: "2026-10-10 21:30",
		sprint: "2026-10-10 17:00",
		hasSprint: true,
		canceled: false,
		recordingSprint: "6b7983e6fd0a304b1beb758deff21e47",
		recordingQuali: "2d9cff065e57c4b9a9ded4b77ae21fbf",
		recordingRace: "a7cf4989c099f3c660fecbc2eb7777e7"
	},
	{   id: "gp19", name: "Гран-при США",
		track: "americas",
		tires: "234",
		date: "2026-10-26 04:00",
		quali: "2026-10-25 05:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "04ade7a0eab10f8c19f861b9eb5f738c",
		recordingRace: "3fd177d06252cb97e7ce2df0fcd2181a"
	},
	{   id: "gp20", name: "Гран-при Мехико",
		track: "rodriguez",
		tires: "345",
		date: "2026-11-02 04:00",
		quali: "2026-11-01 05:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "0c93964169b0f38be8f4dfd24c09503b",
		recordingRace: "6a57ccd733ee72e5ad7376248458f67f"
	},
	{   id: "gp21", name: "Гран-при Сан-Паулу",
		track: "interlagos",
		tires: "345",
		date: "2026-11-09 01:00",
		quali: "2026-11-08 02:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "1f08765647277513d847bb71513bd71c",
		recordingRace: "ea5b43fda708215a942e6f11d2c21e9e"
	},
	{   id: "gp22", name: "Гран-при Лас-Вегаса",
		track: "vegas",
		tires: "345",
		date: "2026-11-22 12:00",
		quali: "2026-11-21 13:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "6048037528f0c71cbb40e4d119d0f153",
		recordingRace: "c2606c9ab500e2366ab31511c6ca5dfa"
	},
	{   id: "gp23", name: "Гран-при Катара",
		track: "lusail",
		tires: "123",
		date: "2026-11-30 00:00",
		quali: "2026-11-29 02:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "8cf13dafbf6df98c1ab4e066fc817cf3",
		recordingRace: "a6be1950beb2b6eda7f8e107c95accf7"
	},
	{   id: "gp24", name: "Гран-при Абу-Даби",
		track: "yas_marina",
		tires: "345",
		date: "2026-12-06 21:00",
		quali: "2026-12-05 22:00",
		sprint: "",
		hasSprint: false,
		canceled: false,
		recordingSprint: "",
		recordingQuali: "68534343d93c49b039b982c247be012b",
		recordingRace: "5023b3585373e76e4575269a0398fdf9"
	}
];

const calendarIndex = new Map(calendarData.map(gp => [gp.id, gp]));
const calendarTrackIndex = new Map();
calendarData.forEach(gp => {
    if (!gp.canceled && !calendarTrackIndex.has(gp.track)) {
        calendarTrackIndex.set(gp.track, gp);
    }
});

calendarData.forEach(gp => {
    if (gp.tires && typeof gp.tires === 'string' && !gp.tires.includes('C')) {
        const digits = gp.tires.replace(/\D/g, '').split('');
        gp.tires = digits.map(d => `C${d}`).join(', ');
    }
});

let animationTimeout = null;
let currentHighlightedGpId = null;

const CALENDAR_PATTERN_SVG = `<svg viewBox="0 0 928 800" preserveAspectRatio="xMidYMid slice" fill="none"><g><path d="M525.317 408.664H580.116C595.812 408.664 609.647 402.398 617.198 391.253L730.294 226.315H674.743C659.047 226.315 645.977 232.581 638.413 243.726L525.317 408.664Z"></path><path d="M209.91 406.694H264.709C280.405 406.694 293.99 400.427 301.105 389.282L407.732 224.344H352.181C336.485 224.344 323.653 230.611 316.537 241.756L209.91 406.694Z"></path><path d="M406.94 225.349H461.739C477.435 225.349 491.02 219.083 498.135 207.938L604.762 43H549.211C533.515 43 520.683 49.2665 513.567 60.4113L406.94 225.349Z"></path><path d="M730.665 226.314H785.463C801.16 226.314 814.744 220.047 821.86 208.903L928.5 43.9646H872.949C857.252 43.9646 844.421 50.2311 837.305 61.3759L730.678 226.314H730.665Z"></path><path d="M566.424 225.349H621.223C636.92 225.349 650.504 219.083 657.619 207.938L764.247 43H708.695C692.999 43 680.167 49.2665 673.052 60.4113L566.424 225.349Z"></path><path d="M369.341 407.118H424.14C439.836 407.118 453.42 400.851 460.536 389.706L567.163 224.768H511.612C495.915 224.768 483.084 231.035 475.968 242.18L369.341 407.118Z"></path><path d="M701.396 408.254H756.195C771.892 408.254 785.476 401.987 792.591 390.842L899.219 225.904H843.667C827.971 225.904 815.139 232.171 808.024 243.316L701.396 408.254Z"></path><path d="M175.004 588.528H229.803C245.499 588.528 259.084 582.261 266.199 571.116L372.826 406.178H317.275C301.579 406.178 288.747 412.445 281.632 423.59L175.004 588.528Z"></path><path d="M13.5 588.528H68.2988C83.9952 588.528 97.5794 582.261 104.695 571.116L211.322 406.178H155.771C140.075 406.178 127.243 412.445 120.127 423.59L13.5 588.528Z"></path><path d="M327.493 591H382.292C397.988 591 411.573 584.733 418.688 573.589L525.316 408.651H469.764C454.068 408.651 441.236 414.917 434.121 426.062L327.493 591Z"></path><path d="M668.222 588.528H723.021C738.717 588.528 752.301 582.261 759.417 571.116L866.044 406.178H810.493C794.796 406.178 781.965 412.445 774.849 423.59L668.222 588.528Z"></path><path d="M506.715 588.528H561.514C577.21 588.528 590.794 582.261 597.91 571.116L704.537 406.178H648.986C633.29 406.178 620.458 412.445 613.342 423.59L506.715 588.528Z"></path></g></svg>`;

const getGPById = id => calendarIndex.get(id) || null;

const getGPName = gpId => {
    const gp = calendarIndex.get(gpId);
    return gp ? gp.name : gpId;
};

const getGPCountry = gpId => {
    const gp = calendarIndex.get(gpId);
    if (!gp) return 'xx';
    const track = getTrackById(gp.track);
    return track ? track.country : 'xx';
};

const getTrackForGP = gpId => {
    const gp = calendarIndex.get(gpId);
    return gp ? getTrackById(gp.track) : null;
};

const getGPByTrackId = trackId => calendarTrackIndex.get(trackId) || null;

const isEventNearOrPassed = eventDateStr => {
    if (!eventDateStr) return false;
    const eventDate = new Date(eventDateStr);
    return new Date() >= new Date(eventDate.getTime() - 5 * 60 * 1000);
};

const formatDateLong = dateStr => new Date(dateStr).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit'
    });

const formatDateFull = dateStr => new Date(dateStr).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

const formatDateMini = dateStr => new Date(dateStr).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'short'
    });

// Акценты карточек календаря по стране этапа — по аналогии с цветом команды.
const TRACK_ACCENTS = {
    au: '#FFCD00', cn: '#E23A3A', jp: '#E6002D', sa: '#00A651',
    us: '#4C6FFF', ca: '#FF3B3B', mc: '#E10600', es: '#F5B700',
    at: '#ED2939', gb: '#4C6FFF', be: '#FDDA24', hu: '#6BBF59',
    nl: '#FF7A00', it: '#00A86B', az: '#00B5E2', bh: '#CE1126',
    sg: '#EF3340', mx: '#00A86B', br: '#FFD400', qa: '#8A1538',
    ae: '#00A651'
};

const TRACK_ACCENT_FALLBACK = '#E10600';

const getTrackAccent = country => TRACK_ACCENTS[country] || TRACK_ACCENT_FALLBACK;

const GP_MONTHS_RU = ['ЯНВ', 'ФЕВ', 'МАР', 'АПР', 'МАЙ', 'ИЮН', 'ИЮЛ', 'АВГ', 'СЕН', 'ОКТ', 'НОЯ', 'ДЕК'];
const GP_WEEKDAYS_RU = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];

const getGPDateParts = dateStr => {
    const date = new Date(String(dateStr).replace(' ', 'T'));
    return {
        day: String(date.getDate()).padStart(2, '0'),
        month: GP_MONTHS_RU[date.getMonth()],
        weekday: GP_WEEKDAYS_RU[date.getDay()],
        time: `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
    };
};

const getGPShortTitle = name => String(name || '').replace(/^Гран-при\s+/i, '');
const getTrackCity = track => (track.location || '').split(',')[0].trim();

const getVideoUrl = videoId => {
    if (!videoId) return null;
    // Если вдруг попадётся полный URL — вытащим из него ID
    if (videoId.startsWith('http://') || videoId.startsWith('https://')) {
        const m = videoId.match(/\/video\/([a-zA-Z0-9_-]+)/);
        return m ? `https://rutube.ru/video/${m[1]}/` : videoId;
    }
    return `https://rutube.ru/video/${videoId}/`;
};

const getAvailableSessionsForGP = gpId => {
    const gp = calendarIndex.get(gpId);
    if (!gp || gp.canceled) return [];

    const sessions = [];

	if (gp.recordingSpecRace) {
		const url = getVideoUrl(gp.recordingSpecRace);
		if (url) sessions.push({
			type: 'spec',
			label: 'Спец-гонка',
			videoId: gp.recordingSpecRace,
			videoUrl: url,
			available: true
		});
	}

    if (gp.hasSprint && gp.recordingSprint && gp.sprint && isEventNearOrPassed(gp.sprint)) {
        const url = getVideoUrl(gp.recordingSprint);
        if (url) sessions.push({ type: 'sprint', label: 'Спринт', videoId: gp.recordingSprint, videoUrl: url, available: true });
    }

    if (gp.recordingQuali && gp.quali && isEventNearOrPassed(gp.quali)) {
        const url = getVideoUrl(gp.recordingQuali);
        if (url) sessions.push({ type: 'quali', label: 'Квалификация', videoId: gp.recordingQuali, videoUrl: url, available: true });
    }

    if (isEventNearOrPassed(gp.date) && gp.recordingRace) {
        const url = getVideoUrl(gp.recordingRace);
        if (url) sessions.push({ type: 'race', label: 'Гонка', videoId: gp.recordingRace, videoUrl: url, available: true });
    }

    return sessions;
};

const isRaceFinishedForGP = gpId => {
    if (typeof detailedResults === 'undefined') return false;
    const results = detailedResults[gpId];
    if (!results) return false;

    const keys = Object.keys(results).filter(k => k !== '000');
    if (keys.length === 0) return false;

    return keys.some(k => {
        const v = results[k];
        const pts = (v && typeof v === 'object' && v.points !== undefined) ? v.points : v;
        return typeof pts === 'number';
    });
};

const pluralize = (number, one, few, many) => {
    const n = Math.abs(number);
    if (n % 10 === 1 && n % 100 !== 11) return one;
    if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) return few;
    return many;
};

const smoothScrollToElement = (element, duration = 800) => {
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const offsetY = window.innerHeight / 2 - rect.height / 2;
    const targetPosition = rect.top + window.pageYOffset - offsetY;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const startTime = performance.now();

    const animation = currentTime => {
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(0, startPosition + distance * ease);
        if (progress < 1) requestAnimationFrame(animation);
    };

    requestAnimationFrame(animation);
};

const clearAllHighlights = cardsArea => {
    cardsArea.querySelectorAll('.calendar-card.upcoming-highlight').forEach(c => c.classList.remove('upcoming-highlight'));
    document.querySelectorAll('.calendar-nav-item.upcoming-highlight').forEach(c => c.classList.remove('upcoming-highlight'));
    cardsArea.querySelectorAll('.calendar-card.highlight').forEach(c => c.classList.remove('highlight'));
};

const scrollToGPCard = (gpId, cardsArea) => {
    if (currentHighlightedGpId === gpId) return;

    if (animationTimeout) {
        clearTimeout(animationTimeout);
        animationTimeout = null;
    }

    const oldCard = cardsArea.querySelector('.calendar-card.upcoming-highlight');
    if (oldCard) oldCard.classList.remove('upcoming-highlight');

    const oldNav = document.querySelector('.calendar-nav-item.upcoming-highlight');
    if (oldNav) oldNav.classList.remove('upcoming-highlight');

    const card = cardsArea.querySelector(`.calendar-card[data-gp-id="${gpId}"]`);
    if (!card) return;

    currentHighlightedGpId = gpId;
    card.classList.add('upcoming-highlight');

    const navItem = document.querySelector(`.calendar-nav-item[data-gp-id="${gpId}"]`);
    if (navItem) navItem.classList.add('upcoming-highlight');

    smoothScrollToElement(card, 800);

    setTimeout(() => {
        card.classList.add('highlight');
        setTimeout(() => card.classList.remove('highlight'), 1500);
    }, 800);
};

const scrollToCurrentGP = () => {
    const cardsArea = document.getElementById('calendarCardsArea');
    if (!cardsArea) return;

    if (animationTimeout) {
        clearTimeout(animationTimeout);
        animationTimeout = null;
    }

    clearAllHighlights(cardsArea);

    const cards = cardsArea.querySelectorAll('.calendar-card');
    const now = new Date();

    const activeCards = Array.from(cards).filter(card => {
        const gp = calendarIndex.get(card.dataset.gpId);
        return gp && !gp.canceled;
    });

    let target = activeCards.find(c => new Date(c.dataset.date).toDateString() === now.toDateString());
    if (!target) target = activeCards.find(c => new Date(c.dataset.date) > now);
    if (!target && activeCards.length) target = activeCards[activeCards.length - 1];
    if (!target) return;

    const gpId = target.dataset.gpId;
    currentHighlightedGpId = gpId;

    smoothScrollToElement(target, 800);
    target.classList.add('highlight');

    animationTimeout = setTimeout(() => {
        target.classList.remove('highlight');
        target.classList.add('upcoming-highlight');

        const navItem = document.querySelector(`.calendar-nav-item[data-gp-id="${gpId}"]`);
        if (navItem) navItem.classList.add('upcoming-highlight');

        animationTimeout = null;
    }, 2000);
};

const buildCalendarNav = (panel, cardsArea) => {
    let title = panel.querySelector('.calendar-nav-title');
    if (!title) {
        title = document.createElement('h3');
        title.className = 'calendar-nav-title';
        title.textContent = 'Календарь Гран-при 2026';
        panel.appendChild(title);
    }

    let gpNumber = 0;
    const now = new Date();

    calendarData.forEach(gp => {
        const track = getTrackForGP(gp.id);
        if (!track) return;

        const raceDate = new Date(gp.date);
        const isPast = raceDate < now && !gp.canceled;
        const isCanceled = gp.canceled;

        const item = document.createElement('div');
        item.className = `calendar-nav-item ${isCanceled ? 'canceled' : isPast ? 'completed' : ''}`;
        item.dataset.gpId = gp.id;

        const displayNumber = isCanceled ? '-' : ++gpNumber;

        item.innerHTML = `
            <span class="calendar-nav-number">${displayNumber}</span>
            <img src="Images/Flags/${track.country}.svg" alt="" class="calendar-nav-flag" title="${getCountryName(track.country)}">
            <span class="calendar-nav-name">
                <span class="nav-gp-full">${gp.name}</span>
                <span class="nav-gp-short">${gp.name.replace('Гран-при ', 'ГП ').replace('-Каталунии', '')}</span>
            </span>
            <span class="calendar-nav-date">${formatDateMini(gp.date)}</span>
        `;

        item.addEventListener('click', () => {
            if (currentHighlightedGpId === gp.id) return;
            scrollToGPCard(gp.id, cardsArea);
        });

        panel.appendChild(item);
    });
};

const renderCalendarCards = container => {
    let gpNumber = 0;
    const now = new Date();

    calendarData.forEach(gp => {
        const track = getTrackForGP(gp.id);
        if (!track) return;

        const raceDate = new Date(gp.date);
        const isToday = raceDate.toDateString() === now.toDateString();
        const isCanceled = gp.canceled;
        const displayNumber = isCanceled ? '-' : ++gpNumber;

        const card = document.createElement('div');
        card.className = 'calendar-card';
        card.dataset.gpId = gp.id;
        card.dataset.date = gp.date;
        card.setAttribute('tabindex', '0');

        if (gp.canceled) card.classList.add('canceled');
        if (isToday) card.classList.add('today');

        const dateParts = getGPDateParts(gp.date);
        card.style.setProperty('--card-accent', isCanceled ? '#7d8897' : getTrackAccent(track.country));

        const patternDiv = document.createElement('div');
        patternDiv.className = 'calendar-card-pattern';
        patternDiv.innerHTML = CALENDAR_PATTERN_SVG;

        let badgesHtml = '';
        if (gp.hasSprint) badgesHtml += '<span class="calendar-badge sprint">SP</span>';
        if (gp.recordingSpecRace) badgesHtml += '<span class="calendar-badge spec">SC</span>';

        const stub = document.createElement('div');
        stub.className = 'calendar-card-stub';
        stub.innerHTML = `
            <span class="calendar-card-month">${dateParts.month}</span>
            <span class="calendar-card-day">${dateParts.day}</span>
            <span class="calendar-card-weekday">${dateParts.weekday} · ${dateParts.time}</span>
            ${badgesHtml ? `<div class="calendar-card-badges">${badgesHtml}</div>` : ''}
        `;

        const perf = document.createElement('div');
        perf.className = 'calendar-card-perf';
        perf.setAttribute('aria-hidden', 'true');

        const mapDiv = document.createElement('div');
        mapDiv.className = 'calendar-card-map';
        mapDiv.innerHTML = `<img src="Images/Tracks/${track.id}.png" alt="" loading="lazy" onerror="this.parentNode.style.display='none'">`;

        const body = document.createElement('div');
        body.className = 'calendar-card-body';

        const topRight = document.createElement('div');
        topRight.className = 'calendar-card-topright';
        topRight.innerHTML = `
            <span class="calendar-card-flag">
                <img src="Images/Flags/${track.country}.svg" alt="" title="${getCountryName(track.country)}" onerror="this.parentNode.style.display='none'">
            </span>
        `;

		const cityName = getTrackCity(track);
		const fullName = (track.trackName || '').trim();
		const shortName = (track.trackNamem || '').trim();

		const shortIsCity = shortName && cityName &&
			shortName.toLowerCase() === cityName.toLowerCase();

		const displayName = shortIsCity
			? fullName
			: (fullName.length > 26 && shortName ? shortName : fullName);

		const cityStem = cityName ? cityName.toLowerCase().replace(/(а|я|ы|и|у|ю|е|о|ь)$/u, '') : '';
		const nameLower = displayName.toLowerCase();
		const cityInName = cityStem.length >= 3 && nameLower.includes(cityStem);

		const subLine = cityName && !cityInName
			? `${displayName} · ${cityName}`
			: displayName;

        const data = document.createElement('div');
        data.className = 'calendar-card-data';
        data.innerHTML = `
            <div class="calendar-card-kicker">${isCanceled ? 'Гран-При · Отменён' : `Гран-При · Этап ${displayNumber}`}</div>
            <h3 class="calendar-card-title">${getGPShortTitle(gp.name)}</h3>
            <div class="calendar-card-sub">${subLine}</div>
        `;

        body.append(topRight, data);
		const footer = document.createElement('div');
		footer.className = 'calendar-card-footer';

		if (gp.canceled) {
			footer.innerHTML = '<span class="calendar-status-text canceled">Гонка отменена</span>';
		} else {
			const sessions = getAvailableSessionsForGP(gp.id);
			const hasRecordings = sessions.length > 0;
			const raceStarted = isEventNearOrPassed(gp.date);

			let actionsHtml = '';
			if (hasRecordings) {
				actionsHtml = `<div class="calendar-card-actions"><button class="calendar-btn recording" data-gp-id="${gp.id}">Запись трансляции</button></div>`;
			} else if (raceStarted) {
				actionsHtml = '<div class="calendar-card-actions"><span class="calendar-btn disabled">Нет записи</span></div>';
			}

			let timerHtml = '';
			if (!raceStarted) {
				timerHtml = `
					<div class="calendar-countdown">
						<span>До гонки:</span>
						<div class="calendar-timer" data-date="${gp.date}">
							<span class="calendar-timer-days">00</span>дн.
							<span class="calendar-timer-hours">00</span>ч.
							<span class="calendar-timer-minutes">00</span>м.
							<span class="calendar-timer-seconds">00</span>с.
						</div>
					</div>
				`;
			}

			footer.innerHTML = actionsHtml + timerHtml;

			const countdownEl = footer.querySelector('.calendar-countdown');
			if (countdownEl && !actionsHtml) {
				countdownEl.classList.add('no-buttons');
			}
		}

        body.appendChild(footer);
        card.append(patternDiv, stub, perf, mapDiv, body);

        card.querySelectorAll('.calendar-btn[data-gp-id]').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                if (typeof openVideoModal === 'function') {
                    openVideoModal(null, gp.name, gp.id);
                }
            });
        });

        card.addEventListener('click', e => {
            if (!e.target.closest('a')) openTrackModal(track, gp);
        });

        card.addEventListener('keydown', e => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            if (e.target.closest('button, a')) return;
            e.preventDefault();
            openTrackModal(track, gp);
        });

        container.appendChild(card);
    });
};

const updateCalendarTimer = timer => {
    const target = new Date(timer.dataset.date);
    const now = new Date();
    const diff = target - now;

    if (diff <= 0) {
        timer.innerHTML = '<span class="calendar-race-started">Событие началось!</span>';
        return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    const daysEl = timer.querySelector('.calendar-timer-days');
    const hoursEl = timer.querySelector('.calendar-timer-hours');
    const minutesEl = timer.querySelector('.calendar-timer-minutes');
    const secondsEl = timer.querySelector('.calendar-timer-seconds');

    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(mins).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(secs).padStart(2, '0');
};

const initCalendarTimers = () => {
    document.querySelectorAll('.calendar-timer').forEach(timer => {
        updateCalendarTimer(timer);
        setInterval(() => updateCalendarTimer(timer), 1000);
    });
};

const animateCalendarContent = (container, cardsArea, upcomingGpId) => new Promise(resolve => {
        const navPanel = container.querySelector('.calendar-nav-panel');
        if (navPanel) {
            navPanel.style.opacity = '0';
            navPanel.style.transform = 'translateX(-15px)';
            navPanel.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

            setTimeout(() => {
                navPanel.style.opacity = '1';
                navPanel.style.transform = 'translateX(0)';
            }, 100);
        }

        const cards = cardsArea.querySelectorAll('.calendar-card');
        if (!cards.length) {
            resolve();
            return;
        }

        cards.forEach((card, index) => {
            const isUpcoming = card.dataset.gpId === upcomingGpId;

            if (isUpcoming) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                card.style.transition = 'none';
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(15px)';
                card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';

                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 200 + (index - 1) * 50);
            }
        });

        setTimeout(resolve, 200 + cards.length * 50 + 100);
    });

const findUpcomingGP = () => {
    const now = new Date();
    const activeGPs = calendarData.filter(gp => !gp.canceled);

    let target = activeGPs.find(gp => new Date(gp.date).toDateString() === now.toDateString());
    if (!target) target = activeGPs.find(gp => new Date(gp.date) > now);
    if (!target && activeGPs.length) target = activeGPs[activeGPs.length - 1];

    return target ? target.id : null;
};

const scrollToUpcomingGPWithGlow = (cardsArea, gpId) => {
    if (!gpId) return;

    const card = cardsArea.querySelector(`.calendar-card[data-gp-id="${gpId}"]`);
    if (!card) return;

    card.classList.add('upcoming-highlight');
    currentHighlightedGpId = gpId;

    smoothScrollToElement(card, 800);

    setTimeout(() => {
        card.classList.add('highlight');
        setTimeout(() => card.classList.remove('highlight'), 1500);
    }, 800);
};

const autoShrinkHeaders = () => {
    document.querySelectorAll('.tm-header h2').forEach(header => {
        const container = header.closest('.tm-header') || header.parentElement;
        const containerWidth = container.clientWidth - 35;

        let fontSize = parseFloat(getComputedStyle(header).fontSize);
        const minFontSize = 10;

        const temp = document.createElement('span');
        temp.style.cssText = `font-family: 'F1Title', sans-serif; white-space: nowrap; visibility: hidden; position: absolute; font-size: ${fontSize}px;`;
        temp.textContent = header.textContent;
        document.body.appendChild(temp);

        while (temp.offsetWidth > containerWidth && fontSize > minFontSize) {
            fontSize -= 1;
            temp.style.fontSize = fontSize + 'px';
        }

        header.style.fontSize = fontSize + 'px';
        header.style.whiteSpace = 'nowrap';
        header.style.overflow = 'hidden';
        header.style.textOverflow = 'ellipsis';

        document.body.removeChild(temp);
    });
};

const createRaceResultRow = (entry, pos) => {
    const row = document.createElement('div');
    row.className = 'track-result-row' + (pos === null ? ' is-out' : '');

    const teamColor = typeof getTeamColor === 'function' ? getTeamColor(entry.team) : '#e10600';
    row.style.setProperty('--team-color', teamColor);
    row.title = entry.driver.name;

    if (pos !== null) {
        const posEl = document.createElement('span');
        posEl.className = 'track-result-pos' + (pos === 1 ? ' winner' : '');
        posEl.textContent = pos;
        row.appendChild(posEl);
    }

    const logo = document.createElement('img');
    logo.className = 'track-result-logo';
    logo.src = typeof getTeamLogo === 'function' ? getTeamLogo(entry.team) : '';
    logo.alt = entry.team;
    logo.onerror = () => { logo.style.display = 'none'; };
    row.appendChild(logo);

    const flag = document.createElement('img');
    flag.className = 'track-result-flag';
    flag.src = `Images/Flags/${entry.driver.country}.svg`;
    flag.title = typeof getCountryName === 'function' ? getCountryName(entry.driver.country) : entry.driver.country;
    flag.onerror = () => { flag.style.display = 'none'; };
    row.appendChild(flag);

    const name = document.createElement('span');
    name.className = 'track-result-name';
    name.textContent = entry.driver.name;
    row.appendChild(name);

    if (pos !== null) {
        const points = document.createElement('span');
        points.className = 'track-result-points' + (entry.points > 0 ? ' has-points' : '');
        points.textContent = entry.points;
        row.appendChild(points);
    } else {
        const tag = document.createElement('span');
        tag.className = `track-result-status ${entry.status}`;
        tag.textContent = entry.status.toUpperCase();
        row.appendChild(tag);
    }

    row.addEventListener('click', e => {
        e.stopPropagation();
        if (typeof openDriverModal === 'function') openDriverModal(entry.driver);
    });

    return row;
};

const buildRaceResultPanel = (gpId, gp) => {
    if (!gpId || typeof detailedResults === 'undefined') return null;

    const results = detailedResults[gpId];
    if (!results) return null;

    const finished = [];
    const nonFinished = [];

    Object.keys(results).forEach(driverId => {
        if (driverId === '000') return;

        const raw = results[driverId];
        let value = raw;
        let teamOverride = null;

        if (raw && typeof raw === 'object') {
            value = raw.points;
            teamOverride = raw.team || null;
        }

        if (value === 'dnp') return;

        const driver = typeof findDriverById === 'function' ? findDriverById(driverId) : null;
        if (!driver) return;

        const displayTeam = teamOverride || driver.team;

        if (typeof value === 'number') {
            finished.push({ driverId, driver, team: displayTeam, points: value, status: null });
            return;
        }

        if (value === 'dnf' || value === 'dsq' || value === 'dns') {
            nonFinished.push({ driverId, driver, team: displayTeam, points: null, status: value });
        }
    });

    if (!finished.length && !nonFinished.length) return null;

    finished.sort((a, b) => b.points - a.points);

    const statusOrder = { dnf: 1, dsq: 2, dns: 3 };
    nonFinished.sort((a, b) => {
        const d = (statusOrder[a.status] || 99) - (statusOrder[b.status] || 99);
        return d !== 0 ? d : a.driver.name.localeCompare(b.driver.name, 'ru');
    });

    const top10 = finished.slice(0, 10);

    const panel = document.createElement('div');
    panel.className = 'track-result';

    const head = document.createElement('div');
    head.className = 'track-result-head';

    const cap = document.createElement('div');
    cap.className = 'track-cap';
    cap.innerHTML = `Результат гонки <span class="track-cap-hint">${gp?.date ? formatDateFull(gp.date) : ''}</span>`;
    head.appendChild(cap);

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'track-result-toggle';
    toggle.textContent = 'Показать';
    head.appendChild(toggle);

    panel.appendChild(head);

    const body = document.createElement('div');
    body.className = 'track-result-body blurred';

    const grid = document.createElement('div');
    grid.className = 'track-result-grid';

    const topCol = document.createElement('div');
    topCol.className = 'track-result-col track-result-col--top';

    const topTitle = document.createElement('div');
    topTitle.className = 'track-result-col-title';
    topTitle.textContent = 'Топ-10';
    topCol.appendChild(topTitle);

    const topList = document.createElement('div');
    topList.className = 'track-result-list track-result-list--two';

    if (!top10.length) {
        const empty = document.createElement('div');
        empty.className = 'track-result-empty';
        empty.textContent = 'Нет финишировавших';
        topList.appendChild(empty);
    } else {
        top10.forEach((entry, index) => topList.appendChild(createRaceResultRow(entry, index + 1)));
    }
    topCol.appendChild(topList);

    const outCol = document.createElement('div');
    outCol.className = 'track-result-col track-result-col--out';

    const outTitle = document.createElement('div');
    outTitle.className = 'track-result-col-title';
    outTitle.textContent = 'Сошли';
    outCol.appendChild(outTitle);

    const outList = document.createElement('div');
    outList.className = 'track-result-list';
    if (nonFinished.length > 5) outList.classList.add('track-result-list--two');

    if (!nonFinished.length) {
        const empty = document.createElement('div');
        empty.className = 'track-result-empty';
        empty.textContent = 'Все финишировали';
        outList.appendChild(empty);
    } else {
        nonFinished.forEach(entry => outList.appendChild(createRaceResultRow(entry, null)));
    }
    outCol.appendChild(outList);

    grid.append(topCol, outCol);
    body.appendChild(grid);
    panel.appendChild(body);

    toggle.addEventListener('click', e => {
        e.stopPropagation();
        const hidden = body.classList.toggle('blurred');
        toggle.textContent = hidden ? 'Показать' : 'Скрыть';
    });

    return panel;
};

const buildTrackWinnersPanel = track => {
    if (!track) return null;

    const winners = typeof getTrackTopWinners === 'function' ? getTrackTopWinners(track.id, 5) : [];

    const panel = document.createElement('aside');
    panel.className = 'track-winners-col';

    const head = document.createElement('div');
    head.className = 'track-cap';
    head.innerHTML = winners.length
        ? `Пилоты по кол-ву побед`: 'Победители';
    panel.appendChild(head);

    const list = document.createElement('div');
    list.className = 'track-winners-list';

    if (!winners.length) {
        const empty = document.createElement('div');
        empty.className = 'track-winners-empty';
        empty.textContent = 'Нет данных';
        list.appendChild(empty);
    } else {
        winners.forEach((entry, index) => {
            const row = document.createElement('div');
            row.className = 'track-winner-row' + (index === 0 ? ' winner' : '');
            row.style.setProperty('--team-color', entry.color || (typeof getTeamColor === 'function' ? getTeamColor(entry.team) : '#E10600'));
            const seasonNote = entry.seasonWins > 0
                ? `, из них ${entry.seasonWins} в текущем сезоне`
                : '';
            row.title = `${entry.name} — ${entry.wins} ${pluralize(entry.wins, 'победа', 'победы', 'побед')}${seasonNote}`;

            const pos = document.createElement('span');
            pos.className = 'track-winner-pos';
            pos.textContent = index + 1;
            row.appendChild(pos);

            const flag = document.createElement('img');
            flag.className = 'track-winner-flag';
            flag.src = `Images/Flags/${entry.country}.svg`;
            flag.alt = entry.country;
            flag.onerror = () => { flag.style.display = 'none'; };
            row.appendChild(flag);

            const name = document.createElement('span');
            name.className = 'track-winner-name';
            name.textContent = entry.name;
            row.appendChild(name);

            const count = document.createElement('span');
            count.className = 'track-winner-count';
            count.textContent = entry.wins;

            row.appendChild(count);

            if (entry.driver) {
                row.classList.add('clickable');
                row.addEventListener('click', e => {
                    e.stopPropagation();
                    if (typeof openDriverModal === 'function') openDriverModal(entry.driver);
                });
            }

            list.appendChild(row);
        });
    }

    panel.appendChild(list);
    return panel;
};

const buildTrackStatsColumn = track => {
    const stat = (value, label, isText, unit) => `
        <div class="track-stat${isText ? ' track-stat--text' : ''}">
            <span class="track-stat-num">${value}${unit ? `<span class="track-stat-unit">${unit}</span>` : ''}</span>
            <span class="track-stat-lbl">${label}</span>
        </div>`;

    const col = document.createElement('aside');
    col.className = 'track-stats-col';
    col.innerHTML = `
        <div class="track-cap">Характеристики</div>
        <div class="track-stats-list">
            ${stat(track.length, 'Длина', false, 'км')}
            <div class="track-stat-pair">
                ${stat(track.laps, pluralize(track.laps, 'круг', 'круга', 'кругов'))}
                ${stat(track.turns, pluralize(track.turns, 'поворот', 'поворота', 'поворотов'))}
            </div>
            ${stat(track.elevation, 'Перепад высот', false, 'м')}
            ${stat(track.speed, 'Средняя скорость', false, 'км/ч')}
            ${stat(track.firstrace, 'Первая гонка')}
            ${stat(track.direction === 'по часовой стрелке' ? 'По часовой' : 'Против часовой', 'Направление', true)}
        </div>`;

    return col;
};

const buildTrackRecordsBlock = track => {
    const parseRecord = record => {
        const parts = String(record || '').split(', ');
        return { time: parts[0], sub: parts.slice(1).join(', ') };
    };

    const card = (label, record) => {
        const { time, sub } = parseRecord(record);
        return `
            <div class="track-rec">
                <span class="track-rec-lbl">${label}</span>
                <span class="track-rec-time">${time}</span>
                <span class="track-rec-sub">${sub}</span>
            </div>`;
    };

    const block = document.createElement('div');
    block.className = 'track-records-block';
    block.innerHTML = `
        <div class="track-cap">Рекорды круга</div>
        <div class="track-records">
            ${card('Круг в гонке', track.lapRecord)}
            ${card('Круг в квалификации', track.qulRecord)}
        </div>`;

    return block;
};

const openTrackModal = (track, gp) => {
    document.querySelector('.track-modal-overlay')?.remove();

    const scrollY = window.scrollY;
    Object.assign(document.body.style, {
        position: 'fixed',
        top: `-${scrollY}px`,
        width: '100%',
        overflowY: 'scroll'
    });

    const unlock = () => {
        Object.assign(document.body.style, { position: '', top: '', width: '', overflowY: '' });
        window.scrollTo(0, scrollY);
    };

    const overlay = document.createElement('div');
    overlay.className = 'track-modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'track-modal';

    const modalContent = document.createElement('div');
    modalContent.className = 'track-modal-content';

    const close = () => {
        overlay.remove();
        unlock();
        document.removeEventListener('keydown', esc);
    };

    function esc(e) {
        if (e.key === 'Escape') close();
    }

    const shell = document.createElement('div');
    shell.className = 'track-shell';

    const pattern = document.createElement('div');
    pattern.className = 'track-shell-pattern';
    pattern.innerHTML = CALENDAR_PATTERN_SVG;
    shell.appendChild(pattern);

    const grid = document.createElement('div');
    grid.className = 'track-shell-grid';

    grid.appendChild(buildTrackStatsColumn(track));

    const ghostText = String(track.trackNamem || track.trackName || '').toUpperCase();
    const ghostSize = Math.max(24, Math.min(44, Math.round(560 / Math.max(ghostText.length, 6))));

    const displayTitle = track.title || track.trackNamem || track.trackName;
    const displayKicker = track.kicker || track.type || getCountryName(track.country);

    const mainCol = document.createElement('main');
    mainCol.className = 'track-main-col';
    mainCol.innerHTML = `
        <div class="track-main-inner">
            <div class="track-kicker">
                <span>${displayKicker}</span>
            </div>
            <div class="track-head">
                <h2 class="track-title" title="${track.trackName}">${displayTitle}</h2>
            </div>
            <div class="track-loc">
                <span class="track-loc-item">
                    <img class="track-loc-flag" src="Images/Flags/${track.country}.svg" alt="">
                    <span>${track.location}</span>
                </span>
            </div>
            <div class="track-map">
                <div class="track-ghost" style="font-size: 70px">${ghostText}</div>
                <img src="Images/Tracks/${track.id}.png" alt="${track.trackName}" onerror="this.src='Images/Tracks/default.webp'">
            </div>
        </div>
    `;
    grid.appendChild(mainCol);

    const winnersPanel = buildTrackWinnersPanel(track);
    if (winnersPanel) {
        const recordsBlock = buildTrackRecordsBlock(track);
        if (recordsBlock) winnersPanel.insertBefore(recordsBlock, winnersPanel.firstChild);
        grid.appendChild(winnersPanel);
    }

    shell.appendChild(grid);

    let targetGp = gp;
    if (!targetGp?.id) targetGp = getGPByTrackId(track.id);
    if (targetGp?.id && isRaceFinishedForGP(targetGp.id)) {
        const panel = buildRaceResultPanel(targetGp.id, targetGp);
        if (panel) {
            shell.appendChild(panel);
            requestAnimationFrame(() => {
                setTimeout(() => panel.classList.add('visible'), 250);
            });
        }
    }

    modalContent.appendChild(shell);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'track-modal-close';
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', close);
    modal.appendChild(closeBtn);

    modal.appendChild(modalContent);

    overlay.appendChild(modal);
    overlay.addEventListener('click', e => {
        if (e.target === overlay) close();
    });

    document.addEventListener('keydown', esc);
    document.body.appendChild(overlay);

    const fitTrackTitle = () => {
        const title = mainCol.querySelector('.track-title');
        if (!title) return;

        const lineHeight = () => parseFloat(getComputedStyle(title).lineHeight) || 1;
        let size = parseFloat(getComputedStyle(title).fontSize) || 24;
        title.style.fontSize = size + 'px';

        while (size > 13 && title.getBoundingClientRect().height > lineHeight() * 2 + 1) {
            size -= 1;
            title.style.fontSize = size + 'px';
        }
    };

    requestAnimationFrame(() => {
        overlay.classList.add('active');
        modal.classList.add('active');
        fitTrackTitle();
    });

    if (document.fonts?.ready) {
        document.fonts.ready.then(fitTrackTitle).catch(() => {});
    }
};

const getVideoEmbedUrl = videoUrl => {
    if (!videoUrl) return null;
    if (videoUrl.includes('/video/')) {
        const id = videoUrl.split('/video/')[1];
        if (id) return `https://rutube.ru/embed/${id.replace(/\/$/, '')}`;
    }
    return videoUrl;
};

const openVideoModal = (videoId, title, gpId) => {
    let currentGp = gpId ? calendarIndex.get(gpId) : null;

    if (!currentGp && videoId) {
        currentGp = calendarData.find(gp =>
            gp.recordingSpecRace === videoId ||
            gp.recordingSprint === videoId ||
            gp.recordingQuali === videoId ||
            gp.recordingRace === videoId
        ) || null;
    }

    const safeTitle = String(title || '');

    if (!currentGp && safeTitle) {
        currentGp = calendarData.find(gp => {
            const track = getTrackForGP(gp.id);
            return track && safeTitle.includes(gp.name.replace('Гран-при ', ''));
        }) || null;
    }

    const availableSessions = currentGp ? getAvailableSessionsForGP(currentGp.id) : [];
    const initialSession = videoId
        ? availableSessions.find(session => session.videoId === videoId) || null
        : null;

    // Если записи нет в календаре — воспроизводим переданное видео напрямую
    const directUrl = (!availableSessions.length && videoId) ? getVideoUrl(videoId) : null;

    if (!availableSessions.length && !directUrl) return;

    document.querySelector('.video-modal-overlay')?.remove();

    const scrollY = window.scrollY;
    Object.assign(document.body.style, {
        position: 'fixed',
        top: `-${scrollY}px`,
        width: '100%',
        overflowY: 'scroll'
    });

    const unlock = () => {
        Object.assign(document.body.style, { position: '', top: '', width: '', overflowY: '' });
        window.scrollTo(0, scrollY);
    };

    const overlay = document.createElement('div');
    overlay.className = 'video-modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'video-modal';

    const close = () => {
        overlay.remove();
        unlock();
        document.removeEventListener('keydown', esc);
        const iframe = modal.querySelector('iframe');
        if (iframe) iframe.src = '';
    };

    function esc(e) {
        if (e.key === 'Escape') close();
    }

    const cleanTitle = (currentGp?.name || safeTitle.replace(/^(Спец-гонка|Спринт|Квалификация|Гонка)\s*/u, '')).trim();

    const currentTrack = currentGp ? getTrackForGP(currentGp.id) : null;
    const locationText = currentTrack ? String(currentTrack.location || '').trim() : '';
    const ghostText = currentTrack
        ? String(currentTrack.trackNamem || currentTrack.trackName || '').toUpperCase()
        : '';

    let flagHtml = '';
    if (currentTrack) {
        flagHtml = `<img src="Images/Flags/${currentTrack.country}.svg" class="video-modal-flag" alt="" title="${getCountryName(currentTrack.country)}">`;
    }

    const pattern = document.createElement('div');
    pattern.className = 'video-modal-pattern';
    modal.appendChild(pattern);

    const modalContent = document.createElement('div');
    modalContent.className = 'video-modal-content';

    const videoContainer = document.createElement('div');
    videoContainer.className = 'video-container';

    const sessionsPanel = document.createElement('div');
    sessionsPanel.className = 'video-sessions-panel';

    modalContent.appendChild(videoContainer);
    modal.appendChild(modalContent);

    const cap = document.createElement('div');
    cap.className = 'video-modal-cap';
    cap.textContent = 'Запись трансляции';
    videoContainer.appendChild(cap);

    const header = document.createElement('div');
    header.className = 'video-modal-header';
    header.innerHTML = `
        <div class="video-modal-title">
            ${flagHtml}
            <span>${cleanTitle}</span>
        </div>
        ${locationText ? `<div class="video-modal-sub">${locationText}</div>` : ''}
    `;
    videoContainer.appendChild(header);

    const body = document.createElement('div');
    body.className = 'video-modal-body';
    videoContainer.appendChild(body);

    const renderPreview = () => {
        body.innerHTML = `
            <div class="video-preview">
                <img class="video-preview-img" src="Images/preview.webp" alt="">
                ${ghostText ? `<div class="video-preview-ghost">${ghostText}</div>` : ''}
            </div>
        `;
    };

    const playSession = session => {
        const url = session.videoUrl || getVideoUrl(session.videoId);
        const embedUrl = getVideoEmbedUrl(url);
        if (!embedUrl) return;

        body.innerHTML = `
            <iframe
                width="560"
                height="315"
                src="${embedUrl}"
                title="${cleanTitle}"
                frameborder="0"
                allowfullscreen
                style="border: none; position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
                loading="lazy"
            ></iframe>
        `;
    };

    const sessionButtons = new Map();

    const selectSession = session => {
        const activeBtn = sessionButtons.get(session);
        if (activeBtn && activeBtn.classList.contains('active')) return;

        sessionButtons.forEach((btn, item) => {
            btn.classList.toggle('active', item === session);
        });
        playSession(session);
    };

    if (availableSessions.length) {
        const panelTitle = document.createElement('div');
        panelTitle.className = 'panel-title';
        panelTitle.textContent = 'Сессии';
        sessionsPanel.appendChild(panelTitle);

        const sessionsList = document.createElement('div');
        sessionsList.className = 'sessions-list';

        availableSessions.forEach((session, index) => {
            const btn = document.createElement('button');
            btn.className = `calendar-btn ${session.type} video-session-btn`;
            btn.innerHTML = `
                <span class="session-num">${String(index + 1).padStart(2, '0')}</span>
                <span class="session-name">${session.label}</span>
                <span class="session-play">▶</span>
            `;

            btn.addEventListener('click', () => selectSession(session));
            sessionButtons.set(session, btn);
            sessionsList.appendChild(btn);
        });

        sessionsPanel.appendChild(sessionsList);
        modalContent.appendChild(sessionsPanel);
    }

    if (initialSession) {
        selectSession(initialSession);
    } else if (directUrl) {
        playSession({ videoId, videoUrl: directUrl });
    } else {
        renderPreview();
    }

    const closeBtn = document.createElement('button');
    closeBtn.className = 'video-modal-close';
    closeBtn.innerHTML = '&times;';
    modal.appendChild(closeBtn);

    closeBtn.addEventListener('click', close);

    overlay.appendChild(modal);
    overlay.addEventListener('click', e => {
        if (e.target === overlay) close();
    });

    document.addEventListener('keydown', esc);
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
        overlay.classList.add('active');
        modal.classList.add('active');
    });
};

const initCalendarPage = container => {
    container.innerHTML = '';
    container.classList.add('calendar-page');
    container.style.cssText = 'display: flex; gap: 0; padding: 0;';

    const navPanel = document.createElement('div');
    navPanel.className = 'calendar-nav-panel';

    const cardsArea = document.createElement('div');
    cardsArea.className = 'calendar-cards-area';
    cardsArea.id = 'calendarCardsArea';

    container.append(navPanel, cardsArea);

    buildCalendarNav(navPanel, cardsArea);
    renderCalendarCards(cardsArea);
    initCalendarTimers();

    const upcomingGpId = findUpcomingGP();

    if (upcomingGpId) {
        const navItem = navPanel.querySelector(`.calendar-nav-item[data-gp-id="${upcomingGpId}"]`);
        if (navItem) navItem.classList.add('upcoming-highlight');
    }

    animateCalendarContent(container, cardsArea, upcomingGpId).then(() => {
        if (upcomingGpId) scrollToUpcomingGPWithGlow(cardsArea, upcomingGpId);
    });
};
