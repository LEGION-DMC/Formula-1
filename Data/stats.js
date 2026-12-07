const STARTING_GRID_WITH_PENALTIES = false;
const STARTING_GRID_WITH_SPRINT = false;

const startingGridData = [
    { position: 1, driverId: '000', team: '' },
    { position: 2, driverId: '000', team: '' },
    { position: 3, driverId: '000', team: '' },
    { position: 4, driverId: '000', team: '' },
    { position: 5, driverId: '000', team: '' },
    { position: 6, driverId: '000', team: '' },
    { position: 7, driverId: '000', team: '' },
    { position: 8, driverId: '000', team: '' },
    { position: 9, driverId: '000', team: '' },
    { position: 10, driverId: '000', team: '' },
	
    { position: 11, driverId: '000', team: '' },
    { position: 12, driverId: '000', team: '' },
    { position: 13, driverId: '000', team: '' },
    { position: 14, driverId: '000', team: '' },
    { position: 15, driverId: '000', team: '' },
    { position: 16, driverId: '000', team: '' },
	
    { position: 17, driverId: '000', team: '' },
    { position: 18, driverId: '000', team: '' },
    { position: 19, driverId: '000', team: '' },
    { position: 20, driverId: '000', team: '' },
    { position: 21, driverId: '000', team: '' },
    { position: 22, driverId: '000', team: '', pitLane: false, penalties: false },
];
/*
const startingGridData = [
    { position: 1, driverId: '000', team: '' },
    { position: 2, driverId: '000', team: '' },
    { position: 3, driverId: '000', team: '' },
    { position: 4, driverId: '000', team: '' },
    { position: 5, driverId: '000', team: '' },
    { position: 6, driverId: '000', team: '' },
    { position: 7, driverId: '000', team: '' },
    { position: 8, driverId: '000', team: '' },
    { position: 9, driverId: '000', team: '' },
    { position: 10, driverId: '000', team: '' },
	
    { position: 11, driverId: '000', team: '' },
    { position: 12, driverId: '000', team: '' },
    { position: 13, driverId: '000', team: '' },
    { position: 14, driverId: '000', team: '' },
    { position: 15, driverId: '000', team: '' },
    { position: 16, driverId: '000', team: '' },
	
    { position: 17, driverId: '000', team: '' },
    { position: 18, driverId: '000', team: '' },
    { position: 19, driverId: '000', team: '' },
    { position: 20, driverId: '000', team: '' },
    { position: 21, driverId: '000', team: '' },
    { position: 22, driverId: '000', team: '', pitLane: false, penalties: false },
];
*/
const polesData = [
    { driver: "antonelli", poles: 8 },
];

const qualiData = [
    { driver1: "Кими Антонелли", 
		score1: 13, 
		score2: 10, 
		driver2: "Джордж Расселл" },
    { driver1: "Шарль Леклер", 
		score1: 13, 
		score2: 10, 
		driver2: "Льюис Хэмилтон" },
    { driver1: "Ландо Норрис", 
		score1: 18, 
		score2: 8, 
		driver2: "Оскар Пиастри" },
    { driver1: "Макс Ферстаппен", 
		score1: 13, 
		score2: 7, 
		driver2: "Исак Хаджар" },
    { driver1: "Лиам Лоусон", 
		score1: 11, 
		score2: 9, 
		driver2: "Арвид Линдблад" },
    { driver1: "Нико Хюлькенберг", 
		score1: 13, 
		score2: 10, 
		driver2: "Габриэль Бортолето" },
    { driver1: "Карлос Сайнс", 
		score1: 18, 
		score2: 5, 
		driver2: "Алекс Албон" },
    { driver1: "Оливер Берман", 
		score1: 13, 
		score2: 5, 
		driver2: "Эстебан Окон" },
    { driver1: "Пьер Гасли", 
		score1: 18, 
		score2: 5, 
		driver2: "Франко Колапинто" },
    { driver1: "Фернандо Алонсо", 
		score1: 21, 
		score2: 2, 
		driver2: "Лэнс Стролл" },
    { driver1: "Серхио Перес", 
		score1: 12, 
		score2: 11, 
		driver2: "Валттери Боттас" },
];

const replacementQualiData = [
    { driver1: "Макс Ферстаппен", 
	score1: 3, 
	score2: 0, 
	driver2: "Лиам Лоусон" },
    { driver1: "Арвид Линдблад", 
	score1: 3, 
	score2: 0, 
	driver2: "Юки Цунода" },
    { driver1: "Оливер Берман", 
	score1: 1, 
	score2: 0, 
	driver2: "Рё Хиракава" },
    { driver1: "Оливер Берман", 
	score1: 3, 
	score2: 1, 
	driver2: "Рафаэль Камара" },
];

const penaltiesData = [
    { driver: "Франко Колапинто", penalties: [
        { date: "01/11/2026", count: 1 },
        { date: "23/08/2026", count: 3 },
        { date: "14/06/2026", count: 1 },
    ]},
    { driver: "Лиам Лоусон", penalties: [
        { date: "30/10/2026", count: 1 },
        { date: "23/08/2026", count: 1 },
        { date: "07/12/2025", count: 1 },
    ]},
    { driver: "Юки Цунода", penalties: [
        { date: "07/12/2025", count: 1 },
    ]},
    { driver: "Оливер Берман", penalties: [
        { date: "07/12/2025", count: 1 },
    ]},
    { driver: "Арвид Линдблад", penalties: [
        { date: "23/08/2026", count: 2 },
    ]},
    { driver: "Пьер Гасли", penalties: [
        { date: "01/11/2026", count: 2 },
    ]},
    { driver: "Карлос Сайнс", penalties: [
        { date: "25/09/2026", count: 2 }, 
    ]},
    { driver: "Алекс Албон", penalties: [
        { date: "08/11/2026", count: 2 },
    ]},
    { driver: "Кими Антонелли", penalties: [
        { date: "25/07/2026", count: 1 },
    ]},
    { driver: "Макс Ферстаппен", penalties: [
        { date: "30/10/2026", count: 1 },
    ]},
];

const pitstopData = [
  { gpId: "gp1", driver: "russell", time: "2.17", teams: [
      { team: "Ferrari", point: 18 }, 
      { team: "Red Bull", point: 15 },
      { team: "Ferrari", point: 12 }, 
      { team: "Racing Bulls", point: 10 },
      { team: "Mercedes", point: 8 }, 
      { team: "McLaren", point: 6 },
      { team: "Racing Bulls", point: 4 }, 
      { team: "Williams", point: 2 },
      { team: "Haas", point: 1 },
  ]},
  { gpId: "gp2", driver: "hamilton", time: "2.29", teams: [
      { team: "Racing Bulls", point: 18 }, 
      { team: "Alpine", point: 15 },
      { team: "Red Bull", point: 12 }, 
      { team: "Alpine", point: 10 },
      { team: "Haas", point: 8 }, 
      { team: "Racing Bulls", point: 6 },
      { team: "Mercedes", point: 4 }, 
      { team: "Williams", point: 2 },
      { team: "Aston Martin", point: 1 },
  ]},
  { gpId: "gp3", driver: "hamilton", time: "2.00", teams: [
      { team: "Ferrari", point: 18 }, 
      { team: "Mercedes", point: 15 },
      { team: "Audi", point: 12 }, 
      { team: "Mercedes", point: 10 },
      { team: "Williams", point: 8 }, 
      { team: "McLaren", point: 6 },
      { team: "McLaren", point: 4 }, 
      { team: "Audi", point: 2 },
      { team: "Aston Martin", point: 1 },
  ]},
  { gpId: "gp5", driver: "lindblad", time: "2.08", teams: [
      { team: "Mercedes", point: 18 }, 
      { team: "Mercedes", point: 15 },
      { team: "Red Bull", point: 12 }, 
      { team: "McLaren", point: 10 },
      { team: "Aston Martin", point: 8 }, 
      { team: "Cadillac", point: 6 },
      { team: "Alpine", point: 4 }, 
      { team: "Cadillac", point: 2 },
      { team: "Aston Martin", point: 1 },
  ]},
  { gpId: "gp6", driver: "lawson", time: "2.20", teams: [
      { team: "McLaren", point: 18 }, 
      { team: "Audi", point: 15 },
      { team: "Red Bull", point: 12 }, 
      { team: "Williams", point: 10 },
      { team: "Red Bull", point: 8 }, 
      { team: "McLaren", point: 6 },
      { team: "Audi", point: 4 }, 
      { team: "Cadillac", point: 2 },
      { team: "Aston Martin", point: 1 },
  ]},
  { gpId: "gp7", driver: "antonelli", time: "2.17", teams: [
      { team: "Audi", point: 18 }, 
      { team: "McLaren", point: 15 },
      { team: "Mercedes", point: 12 }, 
      { team: "Ferrari", point: 10 },
      { team: "Audi", point: 8 }, 
      { team: "Aston Martin", point: 6 },
      { team: "Red Bull", point: 4 }, 
      { team: "Williams", point: 2 },
      { team: "Ferrari", point: 1 },
  ]},
  { gpId: "gp8", driver: "piastri", time: "2.13", teams: [
      { team: "Audi", point: 18 }, 
      { team: "Red Bull", point: 15 },
      { team: "Mercedes", point: 12 }, 
      { team: "Williams", point: 10 },
      { team: "McLaren", point: 8 }, 
      { team: "Red Bull", point: 6 },
      { team: "Mercedes", point: 4 }, 
      { team: "Aston Martin", point: 2 },
      { team: "Racing Bulls", point: 1 },
  ]},
  { gpId: "gp9", driver: "lindblad", time: "2.03", teams: [
      { team: "Ferrari", point: 18 }, 
      { team: "Red Bull", point: 15 },
      { team: "Ferrari", point: 12 }, 
      { team: "Mercedes", point: 10 },
      { team: "Alpine", point: 8 }, 
      { team: "Racing Bulls", point: 6 },
      { team: "Red Bull", point: 4 }, 
      { team: "Mercedes", point: 2 },
      { team: "McLaren", point: 1 },
  ]},
  { gpId: "gp10", driver: "russell", time: "2.18", teams: [
      { team: "Mercedes", point: 18 }, 
      { team: "Racing Bulls", point: 15 },
      { team: "McLaren", point: 12 }, 
      { team: "Audi", point: 10 },
      { team: "Ferrari", point: 8 }, 
      { team: "Ferrari", point: 6 },
      { team: "Red Bull", point: 4 }, 
      { team: "Alpine", point: 2 },
      { team: "Audi", point: 1 },
  ]},
  { gpId: "gp11", driver: "leclerc", time: "2.30", teams: [
      { team: "Williams", point: 18 }, 
      { team: "Red Bull", point: 15 },
      { team: "Mercedes", point: 12 }, 
      { team: "Audi", point: 10 },
      { team: "Aston Martin", point: 8 }, 
      { team: "McLaren", point: 6 },
      { team: "Red Bull", point: 4 }, 
      { team: "Racing Bulls", point: 2 },
      { team: "Audi", point: 1 },
  ]},
  { gpId: "gp12", driver: "lindblad", time: "1.99", teams: [
      { team: "Mercedes", point: 18 }, 
      { team: "Racing Bulls", point: 15 },
      { team: "Aston Martin", point: 12 }, 
      { team: "Alpine", point: 10 },
      { team: "Red Bull", point: 8 }, 
      { team: "Williams", point: 6 },
      { team: "Ferrari", point: 4 }, 
      { team: "Audi", point: 2 },
      { team: "Ferrari", point: 1 },
  ]},
  { gpId: "gp13", driver: "hulkenberg", time: "2.30", teams: [
      { team: "Aston Martin", point: 18 }, 
      { team: "Mercedes", point: 15 },
      { team: "Racing Bulls", point: 12 }, 
      { team: "Aston Martin", point: 10 },
      { team: "Williams", point: 8 }, 
      { team: "Williams", point: 6 },
      { team: "Red Bull", point: 4 }, 
      { team: "Haas", point: 2 },
      { team: "Audi", point: 1 },
  ]},
  { gpId: "gp14", driver: "hulkenberg", time: "2.44", teams: [
      { team: "Red Bull", point: 18 }, 
      { team: "Williams", point: 15 },
      { team: "Mercedes", point: 12 }, 
      { team: "Williams", point: 10 },
      { team: "Haas", point: 8 }, 
      { team: "Cadillac", point: 6 },
      { team: "Cadillac", point: 4 }, 
      { team: "Red Bull", point: 2 },
  ]},
  { gpId: "gp15", driver: "russell", time: "2.14", teams: [
      { team: "Red Bull", point: 18 }, 
      { team: "Audi", point: 15 },
      { team: "Audi", point: 12 }, 
      { team: "Red Bull", point: 10 },
      { team: "Williams", point: 8 }, 
      { team: "Haas", point: 6 },
      { team: "Racing Bulls", point: 4 }, 
      { team: "Haas", point: 2 },
      { team: "Ferrari", point: 1 },
  ]},
  { gpId: "gp16", driver: "russell", time: "2.33", teams: [
      { team: "Alpine", point: 18 }, 
      { team: "Audi", point: 15 },
      { team: "Audi", point: 12 }, 
      { team: "Williams", point: 10 },
      { team: "Mercedes", point: 8 }, 
      { team: "Red Bull", point: 6 },
      { team: "Alpine", point: 4 }, 
      { team: "McLaren", point: 2 },
      { team: "McLaren", point: 1 },
  ]},
  { gpId: "gp17", driver: "verstappen", time: "2.09", teams: [
      { team: "Alpine", point: 18 }, 
      { team: "Audi", point: 15 },
      { team: "Williams", point: 12 }, 
      { team: "Ferrari", point: 10 },
      { team: "Mercedes", point: 8 }, 
      { team: "Ferrari", point: 6 },
      { team: "Aston Martin", point: 4 }, 
      { team: "Red Bull", point: 2 },
      { team: "Racing Bulls", point: 1 },
  ]},
  { gpId: "gp18", driver: "verstappen", time: "2.20", teams: [
      { team: "Aston Martin", point: 18 }, 
      { team: "Mercedes", point: 15 }, 
      { team: "Racing Bulls", point: 12 },
      { team: "Ferrari", point: 10 }, 
      { team: "McLaren", point: 8 }, 
      { team: "Mercedes", point: 6 },
      { team: "Williams", point: 4 }, 
      { team: "Ferrari", point: 2 }, 
      { team: "Racing Bulls", point: 1 },
  ]},
  { gpId: "gp19", driver: "piastri", time: "2.11", teams: [
      { team: "Ferrari", point: 18 }, 
      { team: "Racing Bulls", point: 15 }, 
      { team: "Red Bull", point: 12 },
      { team: "Mercedes", point: 10 }, 
      { team: "Williams", point: 8 }, 
      { team: "Ferrari", point: 6 },
      { team: "Red Bull", point: 4 }, 
      { team: "Audi", point: 2 }, 
      { team: "Racing Bulls", point: 1 },
  ]},
  { gpId: "gp20", driver: "albon", time: "2.11", teams: [
      { team: "Red Bull", point: 18 }, 
      { team: "Racing Bulls", point: 15 }, 
      { team: "Audi", point: 12 },
      { team: "Ferrari", point: 10 }, 
      { team: "Red Bull", point: 8 }, 
      { team: "Mercedes", point: 6 },
      { team: "Racing Bulls", point: 4 }, 
      { team: "Alpine", point: 2 }, 
      { team: "McLaren", point: 1 },
  ]},
  { gpId: "gp21", driver: "bortoleto", time: "2.13", teams: [
      { team: "Racing Bulls", point: 18 }, 
      { team: "Aston Martin", point: 15 }, 
      { team: "McLaren", point: 12 },
      { team: "Racing Bulls", point: 10 }, 
      { team: "Red Bull", point: 8 }, 
      { team: "McLaren", point: 6 },
      { team: "Mercedes", point: 4 }, 
      { team: "Red Bull", point: 2 }, 
      { team: "Ferrari", point: 1 },
  ]},
  { gpId: "gp22", driver: "lawson", time: "2.27", teams: [
      { team: "Audi", point: 18 }, 
      { team: "Red Bull", point: 15 }, 
      { team: "Aston Martin", point: 12 },
      { team: "Cadillac", point: 10 }, 
      { team: "Audi", point: 8 }, 
      { team: "Mercedes", point: 6 },
      { team: "Ferrari", point: 4 }, 
      { team: "Williams", point: 2 }, 
      { team: "Alpine", point: 1 },
  ]},
  { gpId: "gp23", driver: "lawson", time: "1.91", teams: [
      { team: "Audi", point: 18 }, 
      { team: "Audi", point: 15 }, 
      { team: "Mercedes", point: 12 },
      { team: "Ferrari", point: 10 }, 
      { team: "Williams", point: 8 }, 
      { team: "McLaren", point: 6 },
      { team: "Red Bull", point: 4 }, 
      { team: "McLaren", point: 2 }, 
      { team: "Williams", point: 1 },
  ]},
  { gpId: "gp24", driver: "albon", time: "1.95", teams: [
      { team: "Ferrari", point: 18 }, 
      { team: "Racing Bulls", point: 15 }, 
      { team: "Ferrari", point: 12 },
      { team: "Mercedes", point: 10 }, 
      { team: "McLaren", point: 8 }, 
      { team: "McLaren", point: 6 },
      { team: "Aston Martin", point: 4 }, 
      { team: "Mercedes", point: 2 }, 
      { team: "Red Bull", point: 1 },
  ]},
];

const fastestPitstopTeamData = [
    { team: "Aston Martin", time: "2.31" },
    { team: "Alpine", time: "2.30" },
    { team: "Haas", time: "2.67" },
    { team: "Cadillac", time: "2.96" },
];

const enginePartsData = [
    { driver: "Оскар Пиастри",      ice: 5, tc: 4, exh: 3, mguk: 2, es: 3, puce: 3, puanc: 6 },
    { driver: "Ландо Норрис",       ice: 4, tc: 4, exh: 4, mguk: 2, es: 3, puce: 4, puanc: 6 },
    { driver: "Джордж Расселл",     ice: 6, tc: 5, exh: 5, mguk: 4, es: 4, puce: 4, puanc: 6 },
    { driver: "Кими Антонелли",     ice: 6, tc: 4, exh: 4, mguk: 2, es: 4, puce: 4, puanc: 6 },
    { driver: "Макс Ферстаппен",    ice: 5, tc: 5, exh: 5, mguk: 3, es: 3, puce: 3, puanc: 6 },
    { driver: "Исак Хаджар",        ice: 8, tc: 7, exh: 7, mguk: 4, es: 4, puce: 4, puanc: 8 },
    { driver: "Шарль Леклер",       ice: 5, tc: 4, exh: 4, mguk: 3, es: 3, puce: 3, puanc: 6 },
    { driver: "Льюис Хэмилтон",     ice: 6, tc: 5, exh: 5, mguk: 4, es: 4, puce: 4, puanc: 7 },
    { driver: "Александр Албон",    ice: 5, tc: 4, exh: 4, mguk: 2, es: 3, puce: 4, puanc: 5 },
    { driver: "Карлос Сайнс",       ice: 4, tc: 5, exh: 4, mguk: 2, es: 3, puce: 4, puanc: 5 },
    { driver: "Арвид Линдблад",     ice: 7, tc: 6, exh: 5, mguk: 2, es: 3, puce: 3, puanc: 6 },
    { driver: "Лиам Лоусон",        ice: 5, tc: 5, exh: 5, mguk: 2, es: 3, puce: 3, puanc: 7 },
    { driver: "Лэнс Стролл",        ice: 6, tc: 7, exh: 3, mguk: 5, es: 9, puce: 8, puanc: 9 },
    { driver: "Фернандо Алонсо",    ice: 5, tc: 6, exh: 4, mguk: 5, es: 7, puce: 6, puanc: 9 },
    { driver: "Рафаэль Камара",     ice: 4, tc: 4, exh: 4, mguk: 3, es: 3, puce: 3, puanc: 6 },
    { driver: "Оливер Берман",      ice: 5, tc: 5, exh: 5, mguk: 5, es: 4, puce: 4, puanc: 5 },
    { driver: "Нико Хюлькенберг",   ice: 4, tc: 4, exh: 4, mguk: 3, es: 3, puce: 3, puanc: 5 },
    { driver: "Габриэль Бортолето", ice: 5, tc: 5, exh: 5, mguk: 4, es: 6, puce: 6, puanc: 7 },
    { driver: "Пьер Гасли",         ice: 4, tc: 4, exh: 4, mguk: 2, es: 3, puce: 3, puanc: 5 },
    { driver: "Франко Колапинто",   ice: 5, tc: 4, exh: 3, mguk: 2, es: 3, puce: 4, puanc: 5 },
    { driver: "Серхио Перес",       ice: 5, tc: 5, exh: 4, mguk: 4, es: 3, puce: 3, puanc: 5 },
    { driver: "Валттери Боттас",    ice: 5, tc: 5, exh: 4, mguk: 4, es: 4, puce: 4, puanc: 5 },
];

const historicalDriversData = [
    { name: "Михаэль Шумахер", country: "de" },
    { name: "Хуан Пабло Монтойя", country: "co" },
    { name: "Педро де ла Роса", country: "es" },
    { name: "Даниэль Риккиардо", country: "au" },
    { name: "Кевин Магнуссен", country: "dk" },
    { name: "Себастьян Феттель", country: "de" },
];

const DRIVER_SHORT_NAMES = {
    'норрис': 'NOR', 'ферстаппен': 'VER', 'бортолето': 'BOR', 'хаджар': 'HAD',
    'дуэн': 'DOO', 'гасли': 'GAS', 'перес': 'PER', 'антонелли': 'ANT',
    'алонсо': 'ALO', 'леклер': 'LEC', 'стролл': 'STR', 'цунода': 'TSU',
    'албон': 'ALB', 'чжоу': 'ZHO', 'хюлькенберг': 'HUL', 'лоусон': 'LAW',
    'окон': 'OCO', 'линдблад': 'LIN', 'колапинто': 'COL', 'хэмилтон': 'HAM',
    'сайнс': 'SAI', 'расселл': 'RUS', 'боттас': 'BOT', 'пиастри': 'PIA',
    'берман': 'BEA', 'джовинацци': 'GIO', 'хиракава': 'HIR', 'камара': 'CAM'
};

const DRIVER_ID_BY_SHORT = (() => {
    const map = {};

    if (typeof driversData !== 'undefined' && Array.isArray(driversData)) {
        driversData.forEach(d => {
            if (d.id) map[d.id.slice(0, 3).toLowerCase()] = d.id;
        });
    }

    if (typeof driversData !== 'undefined' && Array.isArray(driversData)) {
        driversData.forEach(d => {
            const lastName = d.name.includes(' ') ? d.name.split(' ').pop() : d.name;
            const code = DRIVER_SHORT_NAMES[lastName.toLowerCase()];
            if (code) map[code.toLowerCase()] = d.id;
        });
    }

    return map;
})();

const findDriverByShortId = shortId => {
    if (!shortId) return null;

    if (typeof findDriverById === 'function') {
        const direct = findDriverById(shortId);
        if (direct) return direct;
    }

    const key = String(shortId).toLowerCase();
    const fullId = DRIVER_ID_BY_SHORT[key];
    if (fullId && typeof findDriverById === 'function') return findDriverById(fullId);

    return null;
};

const DHL_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
const ENGINE_LIMITS = { ice: 4, tc: 4, exh: 4, mguk: 3, es: 3, puce: 3, puanc: 6 };
const findDriverByName = fullName => driversData.find(d => d.name === fullName) || null;

const findHistoricalDriverByName = name => {
    const searchName = name.trim();
    const lastName = searchName.split(' ').pop();

    return historicalDriversData.find(d => d.name === searchName)
        || historicalDriversData.find(d => d.name.split(' ').pop() === lastName)
        || null;
};

const getPitstopTeam = driver => {
    if (!driver) return '';
    const team = (driver.team || '').toLowerCase();
    if (team !== 'резерв' && team !== 'reserve') return driver.team;

    if (typeof replacementQualiData !== 'undefined') {
        for (const replacement of replacementQualiData) {
            const replaced = findDriverByName(replacement.driver2);
            if (replaced?.id === driver.id) {
                const main = findDriverByName(replacement.driver1);
                if (main) return main.team;
            }
        }
    }

    if (Array.isArray(driver.reserve) && driver.reserve.length > 0) {
        return driver.reserve[0];
    }
    return driver.team;
};

const getActiveFines = () => {
    const now = new Date();
    const activeFines = {};

    penaltiesData.forEach(entry => {
        if (!Array.isArray(entry.penalties)) return;

        entry.penalties.forEach(penalty => {
            const [day, month, year] = penalty.date.split('/').map(Number);
            const fineDate = new Date(year, month - 1, day);
            const expiryDate = new Date(fineDate);
            expiryDate.setFullYear(expiryDate.getFullYear() + 1);

            if (now < expiryDate) {
                activeFines[entry.driver] = (activeFines[entry.driver] || 0) + penalty.count;
            }
        });
    });

    return activeFines;
};

const syncPenaltiesToDrivers = () => {
    const activeFines = getActiveFines();

    driversData.forEach(driver => { driver.fines = 0; });

    Object.entries(activeFines).forEach(([driverName, count]) => {
        const driver = findDriverByName(driverName);
        if (driver) driver.fines = count;
    });
};

syncPenaltiesToDrivers();

const getStatusClass = (value, limit) => {
    if (value > limit) return 'over-limit';
    if (value === limit) return 'at-limit';
    return '';
};

const buildTeamPointsMap = () => {
    const map = {};
    if (typeof teamsData === 'undefined') return map;

    teamsData.forEach(team => {
        map[team.shortName] = { points: 0, team: team.shortName };
    });

    if (typeof combinedStandings !== 'undefined') {
        combinedStandings.forEach(entry => {
            const driver = findDriverById(entry.driver);
            if (driver && map[driver.team]) {
                map[driver.team].points += entry.points;
            }
        });
    }

    return map;
};

const buildDHLStandings = data => {
    const standings = {};

    const ensureTeam = teamName => {
        if (!standings[teamName]) {
            standings[teamName] = {
                team: teamName,
                points: 0,
                bestTime: null,
                bestTimeNum: Infinity,
                bestDriver: null,
                bestGpId: null,
            };
        }
        return standings[teamName];
    };

    data.forEach(gp => {
        if (gp.driver && gp.driver !== 'none' && gp.time && gp.time !== '0.00') {
            const driver = findDriverById(gp.driver);
            if (driver) {
                const team = gp.team || getPitstopTeam(driver);
                const entry = ensureTeam(team);
                entry.points += 25;

                const t = parseFloat(gp.time);
                if (!isNaN(t) && t < entry.bestTimeNum) {
                    entry.bestTime = gp.time;
                    entry.bestTimeNum = t;
                    entry.bestDriver = driver;
                    entry.bestGpId = gp.gpId;
                }
            }
        }

        if (Array.isArray(gp.teams)) {
            gp.teams.forEach(({ team, point }) => {
                if (!team || team === 'none') return;
                ensureTeam(team).points += point;
            });
        }
    });

    if (typeof fastestPitstopTeamData !== 'undefined') {
        fastestPitstopTeamData.forEach(({ team, time }) => {
            const entry = standings[team];
            if (entry && (!entry.bestTime || entry.bestTimeNum === Infinity)) {
                entry.bestTime = time;
                entry.bestTimeNum = parseFloat(time) || Infinity;
            }
        });
    }

    return Object.values(standings).sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        return (a.bestTimeNum || Infinity) - (b.bestTimeNum || Infinity);
    });
};

const getDNFLeader = counts => {
    let leader = null;

    Object.entries(counts).forEach(([key, count]) => {
        if (!leader || count > leader.count) leader = { key, count };
    });

    return leader;
};

const calculateSeasonDNFLeaders = () => {
    const trackCounts = {};
    const trackMap = {};
    const driverCounts = {};
    const teamCounts = {};

    getAllGPs().forEach(gpId => {
        const results = detailedResults[gpId];
        if (!results || !hasRealResults(gpId, false)) return;

        const gp = getGPById(gpId);
        const track = gp ? getTrackById(gp.track) : null;
        const trackKey = track?.id || gp?.track || gpId;

        if (track && !trackMap[trackKey]) trackMap[trackKey] = { track, gp };

        Object.keys(results).forEach(driverId => {
            if (driverId === '000') return;

            const value = getDriverResultValue(results, driverId);
            if (value !== 'dnf') return;

            trackCounts[trackKey] = (trackCounts[trackKey] || 0) + 1;

            const driver = findDriverById(driverId);
            if (!driver) return;

            driverCounts[driver.id] = (driverCounts[driver.id] || 0) + 1;

            let teamName = getDriverResultTeam(results, driverId, null);
            if (!teamName) {
                if (isReserveTeam(driver.team)) return;
                teamName = driver.team;
            }

            if (!teamName || isReserveTeam(teamName)) return;
            teamCounts[teamName] = (teamCounts[teamName] || 0) + 1;
        });
    });

    const trackLeader = getDNFLeader(trackCounts);
    const driverLeader = getDNFLeader(driverCounts);
    const teamLeader = getDNFLeader(teamCounts);

    return {
        track: (trackLeader && trackMap[trackLeader.key])
            ? { ...trackMap[trackLeader.key], count: trackLeader.count }
            : null,
        driver: driverLeader
            ? { driver: findDriverById(driverLeader.key), count: driverLeader.count }
            : null,
        team: teamLeader
            ? { team: teamLeader.key, count: teamLeader.count }
            : null
    };
};

const createDNFLeadersBlock = () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'stats-table-wrapper stats-dnf-block';

    const header = document.createElement('div');
    header.className = 'stats-dnf-header';
    header.innerHTML = `
        <h3 class="stats-table-title">Статистика сходов</h3>
        <span class="stats-dnf-note">DNF</span>
    `;
    wrapper.appendChild(header);

    const leaders = calculateSeasonDNFLeaders();
    const grid = document.createElement('div');
    grid.className = 'stats-dnf-grid';

    const countHTML = count => count
        ? `<span class="stats-dnf-count" title="DNF">${count}</span>`
        : `<span class="stats-dnf-count is-empty">—</span>`;

    const buildCell = ({ label, type, count, content, teamColor, dataset = {} }) => {
        const cell = document.createElement('div');
        cell.className = `stats-dnf-cell stats-dnf-cell--${type}`;
        if (teamColor) cell.style.setProperty('--team-color', teamColor);
        Object.entries(dataset).forEach(([key, value]) => {
            cell.dataset[key] = value;
        });

        cell.innerHTML = `
            <span class="stats-dnf-label">${label}</span>
            <div class="stats-dnf-value">${content}</div>
            ${countHTML(count)}
        `;
        return cell;
    };

    const emptyContent = `<span class="stats-dnf-name is-empty">Нет данных</span>`;

    const trackName = leaders.track
        ? (leaders.track.gp?.name || leaders.track.track.trackName)
        : '';

    const trackContent = leaders.track
        ? `<img src="Images/Flags/${leaders.track.track.country}.svg" class="stats-dnf-flag" onerror="this.style.display='none'">
           <span class="stats-dnf-name" title="${trackName}">${trackName}</span>`
        : emptyContent;

    const driver = leaders.driver?.driver;
    const driverContent = driver
        ? `<img src="${getTeamLogo(driver.team)}" class="stats-dnf-team-logo" onerror="this.style.display='none'">
           <img src="Images/Flags/${driver.country}.svg" class="stats-dnf-flag" onerror="this.style.display='none'">
           <span class="stats-dnf-name" title="${driver.name}">${driver.name}</span>`
        : emptyContent;

    const teamContent = leaders.team
        ? `<img src="${getTeamLogo(leaders.team.team)}" class="stats-dnf-team-logo" onerror="this.style.display='none'">
           <span class="stats-dnf-name" title="${leaders.team.team}">${leaders.team.team}</span>`
        : emptyContent;

    grid.append(
        buildCell({
            label: 'Трасса',
            type: 'track',
            count: leaders.track?.count,
            content: trackContent,
            dataset: leaders.track?.gp ? { gpId: leaders.track.gp.id } : {}
        }),
        buildCell({
            label: 'Пилот',
            type: 'driver',
            count: leaders.driver?.count,
            content: driverContent,
            teamColor: driver ? getTeamColor(driver.team) : '',
            dataset: driver ? { driverId: driver.id } : {}
        }),
        buildCell({
            label: 'Команда',
            type: 'team',
            count: leaders.team?.count,
            content: teamContent,
            teamColor: leaders.team ? getTeamColor(leaders.team.team) : '',
            dataset: leaders.team ? { team: leaders.team.team } : {}
        })
    );

    wrapper.appendChild(grid);

    wrapper.addEventListener('click', e => {
        const cell = e.target.closest('.stats-dnf-cell');
        if (!cell) return;

        if (cell.dataset.driverId) {
            const foundDriver = findDriverById(cell.dataset.driverId);
            if (foundDriver) openDriverModal(foundDriver);
            return;
        }

        if (cell.dataset.team) {
            const teamData = getTeamData(cell.dataset.team);
            if (teamData) openTeamModal(teamData);
            return;
        }

        if (cell.dataset.gpId) {
            const gp = getGPById(cell.dataset.gpId);
            const track = gp ? getTrackById(gp.track) : null;
            if (track && typeof openTrackModal === 'function') openTrackModal(track, gp);
        }
    });

    return wrapper;
};

const initStatsPage = container => {
    container.style.cssText = 'display: block; padding: 20px;';
    container.innerHTML = '';

    const grid = document.createElement('div');
    grid.className = 'stats-grid';

    const leftCol = document.createElement('div');
    leftCol.className = 'stats-left-col';
    leftCol.append(
        createQualiTable(),
        createPenaltiesTable(),
        createEnginePartsTable()
    );

    const rightCol = document.createElement('div');
    rightCol.className = 'stats-right-col';
    rightCol.append(
        createDNFLeadersBlock(),
        createPitstopTable(),
        createLapRecordTable()
    );

    grid.append(leftCol, rightCol);
    container.appendChild(grid);

    animateStatsContent(container);
};

const animateStatsContent = container => {
    container.querySelectorAll('.stats-table-wrapper').forEach((wrapper, index) => {
        wrapper.style.opacity = '0';
        wrapper.style.transform = 'translateY(15px)';
        wrapper.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

        setTimeout(() => {
            wrapper.style.opacity = '1';
            wrapper.style.transform = 'translateY(0)';
        }, 150 + index * 80);
    });
};

const createQualiTable = () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'stats-table-wrapper';

    const tableTitle = document.createElement('h3');
    tableTitle.className = 'stats-table-title';
    tableTitle.textContent = 'Квалификационный зачёт';
    wrapper.appendChild(tableTitle);

    const tableContainer = document.createElement('div');
    tableContainer.className = 'stats-table-container';

    const table = document.createElement('table');
    table.className = 'stats-table quali-table';

    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr>
            <th colspan="3">Пилот</th>
            <th></th>
            <th colspan="3">Пилот</th>
        </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement('tbody');

    const teamPointsMap = buildTeamPointsMap();

    const sortedQualiData = [...qualiData].sort((a, b) => {
        const driver1a = findDriverByName(a.driver1);
        const driver1b = findDriverByName(b.driver1);
        if (!driver1a || !driver1b) return 0;

        const pointsA = teamPointsMap[driver1a.team]?.points || 0;
        const pointsB = teamPointsMap[driver1b.team]?.points || 0;
        return pointsB - pointsA;
    });

    const createTableRow = (row, isReplacement = false) => {
        const driver1 = findDriverByName(row.driver1);
        const driver2 = findDriverByName(row.driver2);
        if (!driver1 || !driver2) return null;

        const tr = document.createElement('tr');
        if (isReplacement) tr.className = 'replacement-row';

        let score1Class = 'draw';
        let score2Class = 'draw';
        if (row.score1 > row.score2) {
            score1Class = 'winner';
            score2Class = 'loser';
        } else if (row.score1 < row.score2) {
            score1Class = 'loser';
            score2Class = 'winner';
        }

        const driver2Class = isReplacement ? 'replacement-driver' : '';

        tr.innerHTML = `
            <td class="driver-cell driver-cell-left stats-driver-clickable" data-driver-id="${driver1.id}">
                <img src="Images/Flags/${driver1.country}.svg" alt="" title="${getCountryName(driver1.country)}" class="stats-flag">
                <span class="driver-fullname">${driver1.name}</span>
                <span class="driver-shortname">${driver1.namem}</span>
            </td>
            <td class="score-cell ${score1Class}">${row.score1}</td>
            <td class="vs-cell stats-clickable" data-team="${driver1.team}">
                <img src="${getTeamLogo(driver1.team)}" alt="${driver1.team}" class="stats-team-logo" onerror="this.style.display='none'">
            </td>
            <td class="score-cell ${score2Class}">${row.score2}</td>
            <td class="driver-cell driver-cell-right stats-driver-clickable ${driver2Class}" data-driver-id="${driver2.id}">
                <span class="driver-fullname">${driver2.name}</span>
                <span class="driver-shortname">${driver2.namem}</span>
                <img src="Images/Flags/${driver2.country}.svg" alt="" title="${getCountryName(driver2.country)}" class="stats-flag">
            </td>
        `;
        return tr;
    };

    sortedQualiData.forEach(row => {
        const tr = createTableRow(row, false);
        if (tr) tbody.appendChild(tr);
    });

    if (typeof replacementQualiData !== 'undefined' && replacementQualiData.length > 0) {
        const separatorRow = document.createElement('tr');
        separatorRow.className = 'separator-row';
        separatorRow.innerHTML = `
            <td colspan="6">
                <div class="table-separator">
                    <span class="separator-line"></span>
                    <span class="separator-text">Замены пилотов</span>
                    <span class="separator-line"></span>
                </div>
            </td>
        `;
        tbody.appendChild(separatorRow);

        replacementQualiData.forEach(row => {
            const tr = createTableRow(row, true);
            if (tr) tbody.appendChild(tr);
        });
    }

    table.appendChild(tbody);
    tableContainer.appendChild(table);
    wrapper.appendChild(tableContainer);

    wrapper.addEventListener('click', e => {
        const driverCell = e.target.closest('.stats-driver-clickable');
        if (driverCell) {
            const driver = findDriverById(driverCell.dataset.driverId);
            if (driver) openDriverModal(driver);
            return;
        }
        const teamCell = e.target.closest('.stats-clickable');
        if (teamCell) {
            const teamData = getTeamData(teamCell.dataset.team);
            if (teamData) openTeamModal(teamData);
        }
    });

    return wrapper;
};

const createPitstopTable = () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'stats-table-wrapper';

    const headerRow = document.createElement('div');
    headerRow.className = 'stats-table-header';

    const tableTitle = document.createElement('h3');
    tableTitle.className = 'stats-table-title';
    tableTitle.textContent = 'Чемпионат быстрейших пит-стопов сезона';
    headerRow.appendChild(tableTitle);

    const detailBtn = document.createElement('button');
    detailBtn.className = 'results-detail-btn';
    detailBtn.textContent = 'По Этапам';
    headerRow.appendChild(detailBtn);

    wrapper.appendChild(headerRow);

    const tableContainer = document.createElement('div');
    tableContainer.className = 'stats-table-container';
    wrapper.appendChild(tableContainer);

    let mode = 'standings';

    const buildStandingsTable = () => {
        const standings = buildDHLStandings(pitstopData);

        let bestOverallTime = Infinity;
        standings.forEach(row => {
            if (row.bestTimeNum < bestOverallTime) bestOverallTime = row.bestTimeNum;
        });

        const half = Math.ceil(standings.length / 2);
        const leftCol = standings.slice(0, half);
        const rightCol = standings.slice(half);

        const buildTable = (data, startIndex) => {
            const table = document.createElement('table');
            table.className = 'stats-table pitstop-table';

            const thead = document.createElement('thead');
            thead.innerHTML = `
                <tr>
                    <th>#</th>
                    <th>Команда</th>
                    <th>Время лучшего Пит-Стопа (с)</th>
                    <th>Очки</th>
                </tr>
            `;
            table.appendChild(thead);

            const tbody = document.createElement('tbody');
            data.forEach((row, i) => {
                const teamLogo = getTeamLogo(row.team);
                const isBest = row.bestTimeNum === bestOverallTime;
                const pos = startIndex + i + 1;

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="pos-cell">${pos}</td>
                    <td class="team-cell stats-clickable" data-team="${row.team}">
                        <img src="${teamLogo}" alt="${row.team}" class="stats-team-logo" onerror="this.style.display='none'">
                        <span class="team-name">${row.team}</span>
                    </td>
                    <td class="time-cell ${isBest ? 'best-time' : ''}">${row.bestTime ?? '—'}</td>
                    <td class="pitstop-points-cell">${row.points}</td>
                `;
                tbody.appendChild(tr);
            });
            table.appendChild(tbody);
            return table;
        };

        const columnsWrapper = document.createElement('div');
        columnsWrapper.className = 'pitstop-standings-columns';
        columnsWrapper.append(buildTable(leftCol, 0), buildTable(rightCol, half));

        const note = document.createElement('div');
        note.className = 'results-points-note';
        note.innerHTML = `
            <span class="points-note-text">Система начисления очков: <span>1:25 • 2:18 • 3:15 • 4:12 • 5:10 • 6:8 • 7:6 • 8:4 • 9:2 • 10:1</span></span>
        `;

        const result = document.createElement('div');
        result.className = 'pitstop-standings-wrapper';
        result.append(columnsWrapper, note);
        return result;
    };

    const buildDetailsTable = table => {
        const thead = document.createElement('thead');
        thead.innerHTML = `
            <tr>
                <th>#</th>
                <th>Гран-при</th>
                <th>Команда</th>
                <th>Пилот</th>
                <th>Время<span> (с)</span></th>
            </tr>
        `;
        table.appendChild(thead);

        const tbody = document.createElement('tbody');

        const bestPerGP = [];
        pitstopData.forEach(gp => {
            if (!gp.driver || gp.driver === 'none') return;
            if (!gp.time || gp.time === '0.00') return;

            const t = parseFloat(gp.time);
            if (isNaN(t) || t <= 0) return;

            bestPerGP.push({
                driverId: gp.driver,
                time: gp.time,
                timeNum: t,
                gpId: gp.gpId,
                team: gp.team || null,
            });
        });

        let bestOverallTime = Infinity;
        bestPerGP.forEach(row => {
            if (row.timeNum < bestOverallTime) bestOverallTime = row.timeNum;
        });

        bestPerGP.forEach((row, idx) => {
            const driver = findDriverById(row.driverId);
            if (!driver) return;

            const team = row.team || getPitstopTeam(driver);
            const teamLogo = getTeamLogo(team);
            const gpName = getGPName(row.gpId);
            const gpShort = gpName.replace('Гран-при ', 'ГП ').replace('-Каталунии', '');
            const gpCountry = getGPCountry(row.gpId);
            const isBest = row.timeNum === bestOverallTime;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="pos-cell">${idx + 1}</td>
                <td class="gp-cell gp-clickable" data-gp-id="${row.gpId}">
                    <img src="Images/Flags/${gpCountry}.svg" alt="" class="stats-flag">
                    <span class="gp-full">${gpName}</span>
                    <span class="gp-short">${gpShort}</span>
                </td>
                <td class="team-cell stats-clickable" data-team="${team}">
                    <img src="${teamLogo}" alt="${team}" class="stats-team-logo" onerror="this.style.display='none'">
                </td>
                <td class="driver-cell stats-driver-clickable" data-driver-id="${driver.id}">
                    <img src="Images/Flags/${driver.country}.svg" alt="" title="${getCountryName(driver.country)}" class="stats-flag">
                    <span class="driver-fullname">${driver.name}</span>
                    <span class="driver-shortname">${driver.namem}</span>
                </td>
                <td class="time-cell ${isBest ? 'best-time' : ''}">${row.time}</td>
            `;
            tbody.appendChild(tr);
        });

        table.appendChild(tbody);
    };

    const render = () => {
        tableContainer.innerHTML = '';

        if (mode === 'standings') {
            tableTitle.textContent = 'Чемпионат быстрейших пит-стопов сезона';
            detailBtn.textContent = 'По Этапам';
            tableContainer.appendChild(buildStandingsTable());
        } else {
            tableTitle.textContent = 'Быстрейшие пит-стопы сезона';
            detailBtn.textContent = 'Зачёт';
            const table = document.createElement('table');
            table.className = 'stats-table pitstop-table';
            buildDetailsTable(table);
            tableContainer.appendChild(table);
        }
    };

    detailBtn.addEventListener('click', () => {
        mode = mode === 'standings' ? 'details' : 'standings';
        render();
    });

    wrapper.addEventListener('click', e => {
        if (e.target.closest('.results-detail-btn')) return;

        const driverCell = e.target.closest('.stats-driver-clickable');
        if (driverCell) {
            const driver = findDriverById(driverCell.dataset.driverId);
            if (driver) openDriverModal(driver);
            return;
        }
        const teamCell = e.target.closest('.stats-clickable');
        if (teamCell) {
            const teamData = getTeamData(teamCell.dataset.team);
            if (teamData) openTeamModal(teamData);
            return;
        }
        const gpCell = e.target.closest('.gp-clickable');
        if (gpCell) {
            const gp = getGPById(gpCell.dataset.gpId);
            if (gp) {
                const track = getTrackById(gp.track);
                if (track && typeof openTrackModal === 'function') {
                    openTrackModal(track, gp);
                }
            }
        }
    });

    render();
    return wrapper;
};

const createPenaltiesTable = () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'stats-table-wrapper';

    const tableTitle = document.createElement('h3');
    tableTitle.className = 'stats-table-title';
    tableTitle.textContent = 'Штрафы суперлицензии пилотов';
    wrapper.appendChild(tableTitle);

    const tableContainer = document.createElement('div');
    tableContainer.className = 'stats-table-container';

    const table = document.createElement('table');
    table.className = 'stats-table penalties-table';

    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr>
            <th>Команда</th>
            <th>Пилот</th>
            <th>Штрафы</th>
        </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement('tbody');

    const activeFines = getActiveFines();

    const sorted = Object.entries(activeFines)
        .map(([driverName, count]) => ({ driver: driverName, fines: count }))
        .filter(p => p.fines > 0)
        .sort((a, b) => b.fines - a.fines);

    sorted.forEach(row => {
        const driver = findDriverByName(row.driver);
        if (!driver) return;

        const displayTeam = getPitstopTeam(driver);
        const teamLogo = getTeamLogo(displayTeam) || 'Images/logo.png';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="team-cell stats-clickable" data-team="${displayTeam}">
                <img src="${teamLogo}" alt="${displayTeam}" class="stats-team-logo" onerror="this.style.display='none'">
            </td>
            <td class="driver-cell stats-driver-clickable" data-driver-id="${driver.id}">
                <img src="Images/Flags/${driver.country}.svg" alt="" title="${getCountryName(driver.country)}" class="stats-flag">
                <span>${row.driver}</span>
            </td>
            <td class="fines-cell">${row.fines}</td>
        `;
        tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    tableContainer.appendChild(table);
    wrapper.appendChild(tableContainer);

    wrapper.addEventListener('click', e => {
        const driverCell = e.target.closest('.stats-driver-clickable');
        if (driverCell) {
            const driver = findDriverById(driverCell.dataset.driverId);
            if (driver) openDriverModal(driver);
            return;
        }
        const teamCell = e.target.closest('.stats-clickable');
        if (teamCell) {
            const teamData = getTeamData(teamCell.dataset.team);
            if (teamData) openTeamModal(teamData);
        }
    });

    return wrapper;
};

const createLapRecordTable = () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'stats-table-wrapper';

    const tableTitle = document.createElement('h3');
    tableTitle.className = 'stats-table-title';
    tableTitle.textContent = 'Рекорды лучшего круга';
    wrapper.appendChild(tableTitle);

    const tableContainer = document.createElement('div');
    tableContainer.className = 'stats-table-container';

    const table = document.createElement('table');
    table.className = 'stats-table lap-record-table';

    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr>
            <th>#</th>
            <th>Гран-при</th>
            <th>Команда</th>
            <th>Пилот</th>
            <th>Время</th>
        </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement('tbody');

    let currentYear = new Date().getFullYear();
    if (typeof calendarData !== 'undefined' && calendarData.length > 0) {
        const gpWithDate = calendarData.find(gp => gp.date);
        if (gpWithDate) currentYear = new Date(gpWithDate.date).getFullYear();
    }

    const now = new Date();
    const pastGPs = calendarData.filter(gp => {
        const raceDate = new Date(gp.date);
        return raceDate < now && !gp.canceled;
    });

    if (pastGPs.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="5" style="text-align:center;color:#666;padding:20px;">Нет данных для текущего сезона</td>`;
        tbody.appendChild(tr);
    } else {
        let index = 1;

        pastGPs.forEach(gp => {
            const track = getTrackForGP(gp.id);
            if (!track || !track.lapRecord) return;

            const lapRecord = track.lapRecord;

            const timeMatch = lapRecord.match(/^([^,]+)/);
            const time = timeMatch ? timeMatch[1].trim() : lapRecord;

            let driverNameFromRecord = '';
            const driverMatch = lapRecord.match(/,\s*([^-]+?)\s*-\s*/);
            if (driverMatch) driverNameFromRecord = driverMatch[1].trim();
            else {
                const fallbackMatch = lapRecord.match(/,\s*([^,]+?)(?:\s*-\s*|$)/);
                if (fallbackMatch) driverNameFromRecord = fallbackMatch[1].trim();
            }

            let teamFromRecord = '';
            const teamMatch = lapRecord.match(/-\s*([^-]+?)(?:\s*-\s*|\s*$)/);
            if (teamMatch && teamMatch[1]) teamFromRecord = teamMatch[1].trim();

            const yearMatch = lapRecord.match(/\b(\d{4})\b/);
            const recordYear = yearMatch ? yearMatch[1].trim() : '';
            const isCurrentYearRecord = recordYear && parseInt(recordYear, 10) === currentYear;

            let driver = null;
            let driverNameForDisplay = '';
            let driverShortNameForDisplay = '';
            let driverCountry = '';
            let hasDriverId = false;

            if (driverNameFromRecord) {
                let lastName = driverNameFromRecord;
                if (driverNameFromRecord.includes('.')) {
                    const parts = driverNameFromRecord.trim().split(/\s+/);
                    if (parts.length >= 2) lastName = parts[parts.length - 1];
                }

                driver = driversData.find(d => d.name.toLowerCase().includes(lastName.toLowerCase()));

                if (!driver) {
                    const searchTerms = driverNameFromRecord.toLowerCase().split(/\s+/);
                    driver = driversData.find(d => {
                        const nameLower = d.name.toLowerCase();
                        return searchTerms.every(term => nameLower.includes(term));
                    });
                }
            }

            if (driver) {
                driverNameForDisplay = driver.name;
                driverShortNameForDisplay = driver.namem || driver.name;
                driverCountry = driver.country;
                hasDriverId = true;
            } else if (driverNameFromRecord) {
                const historicalDriver = findHistoricalDriverByName(driverNameFromRecord);
                if (historicalDriver) {
                    driverNameForDisplay = historicalDriver.name;
                    const nameParts = historicalDriver.name.split(' ');
                    driverShortNameForDisplay = nameParts.length >= 2
                        ? nameParts[0].charAt(0) + '. ' + nameParts[nameParts.length - 1]
                        : historicalDriver.name;
                    driverCountry = historicalDriver.country;
                } else {
                    driverNameForDisplay = driverNameFromRecord;
                    driverShortNameForDisplay = driverNameFromRecord;
                }
                hasDriverId = false;
            }

            let teamName = teamFromRecord;
            if (typeof teamsData !== 'undefined') {
                const foundTeam = teamsData.find(t => t.name === teamFromRecord || t.shortName === teamFromRecord);
                if (foundTeam) teamName = foundTeam.shortName;
            }

            const isReserveDriver = driver &&
                (driver.team.toLowerCase() === 'резерв' || driver.team.toLowerCase() === 'reserve');

            let teamLogo = getTeamLogo(teamName);
            if (isReserveDriver) teamLogo = 'Images/logo.png';
            if (!teamName || teamName === 'Неизвестно' || teamName === '') {
                teamLogo = 'Images/logo.png';
                teamName = '—';
            }

            let driverClickable = '';
            let teamClickableClass = '';
            let teamClickableAttr = '';

            if (driver && hasDriverId) {
                driverClickable = `stats-driver-clickable" data-driver-id="${driver.id}`;
            }
            if (teamName && teamName !== 'Неизвестно' && teamName !== '' && teamName !== '—' && !isReserveDriver) {
                teamClickableClass = 'stats-clickable';
                teamClickableAttr = `data-team="${teamName}"`;
            }

            let flagHtml = '';
            if (driver && hasDriverId) {
                flagHtml = `<img src="Images/Flags/${driver.country}.svg" alt="" title="${getCountryName(driver.country)}" class="stats-flag">`;
            } else if (driverCountry) {
                flagHtml = `<img src="Images/Flags/${driverCountry}.svg" alt="" title="${getCountryName(driverCountry)}" class="stats-flag">`;
            }

            const driverCellClass = `driver-cell ${driverClickable}`;
            const timeCellClass = `time-cell${isCurrentYearRecord ? ' best-time' : ''}`;
            const teamCellClass = `team-cell ${teamClickableClass} ${isReserveDriver ? 'reserve-team-cell' : ''}`.trim();

            const gpCountry = getGPCountry(gp.id);
            const gpName = getGPName(gp.id);
            const gpShort = gpName.replace('Гран-при ', 'ГП ').replace('-Каталунии', '');

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="pos-cell">${index}</td>
                <td class="gp-cell" data-gp-id="${gp.id}">
                    <img src="Images/Flags/${gpCountry}.svg" alt="" class="stats-flag">
                    <span class="gp-full">${gpName}</span>
                    <span class="gp-short">${gpShort}</span>
                </td>
                <td class="${teamCellClass}" ${teamClickableAttr}>
                    <div class="team-logo-wrapper">
                        <img src="${teamLogo}" alt="${teamName}" class="stats-team-logo" onerror="this.style.display='none'">
                        ${recordYear ? `<span class="team-year">(${recordYear})</span>` : ''}
                    </div>
                </td>
                <td class="${driverCellClass}">
                    ${flagHtml}
                    <span class="driver-fullname">${driverNameForDisplay}</span>
                    <span class="driver-shortname">${driverShortNameForDisplay}</span>
                </td>
                <td class="${timeCellClass}">${time}</td>
            `;
            tbody.appendChild(tr);
            index++;
        });

        if (tbody.children.length === 0) {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td colspan="5" style="text-align:center;color:#666;padding:20px;">Нет данных для текущего сезона</td>`;
            tbody.appendChild(tr);
        }
    }

    table.appendChild(tbody);
    tableContainer.appendChild(table);
    wrapper.appendChild(tableContainer);

    wrapper.addEventListener('click', e => {
        const driverCell = e.target.closest('.stats-driver-clickable');
        if (driverCell) {
            const driverId = driverCell.dataset.driverId;
            if (driverId) {
                const driver = findDriverById(driverId);
                if (driver) openDriverModal(driver);
            }
            return;
        }
        const teamCell = e.target.closest('.stats-clickable');
        if (teamCell) {
            const teamData = getTeamData(teamCell.dataset.team);
            if (teamData) openTeamModal(teamData);
            return;
        }
        const gpCell = e.target.closest('.gp-cell');
        if (gpCell) {
            const gp = getGPById(gpCell.dataset.gpId);
            if (gp) {
                const track = getTrackForGP(gp.id);
                if (track && typeof openTrackModal === 'function') {
                    openTrackModal(track, gp);
                }
            }
        }
    });

    return wrapper;
};

const createEnginePartsTable = () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'stats-table-wrapper';

    const tableTitle = document.createElement('h3');
    tableTitle.className = 'stats-table-title';
    tableTitle.textContent = 'Замена элементов силовой установки';
    wrapper.appendChild(tableTitle);

    const tableContainer = document.createElement('div');
    tableContainer.className = 'stats-table-container';

    const table = document.createElement('table');
    table.className = 'stats-table engine-parts-table';

    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr>
            <th>Команда</th>
            <th>Пилоты</th>
            <th title="Двигатель внутреннего сгорания">ICE</th>
            <th title="Турбонагнетатель">TC</th>
            <th title="Выхлопная система">EXH</th>
            <th title="Кинетический мотор-генератор">MGU-K</th>
            <th title="Накопитель энергии">ES</th>
            <th title="Блок управляющей электроники">PU-CE</th>
            <th title="Вспомогательные компоненты">PU-ANC</th>
        </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement('tbody');

    const teamsMap = {};
    enginePartsData.forEach(item => {
        const driver = findDriverByName(item.driver);
        if (!driver) return;
        (teamsMap[driver.team] ??= []).push({ driver, data: item });
    });

    const teamPointsMap = buildTeamPointsMap();

    const sortedTeams = Object.keys(teamsMap).sort((a, b) => {
        const pointsA = teamPointsMap[a]?.points || 0;
        const pointsB = teamPointsMap[b]?.points || 0;
        return pointsB - pointsA;
    });

    sortedTeams.forEach(teamName => {
        const drivers = teamsMap[teamName].sort((a, b) =>
            (parseInt(a.driver.number) || 0) - (parseInt(b.driver.number) || 0)
        );

        const teamLogo = getTeamLogo(teamName);

        drivers.forEach(({ driver, data }, driverIndex) => {
            const tr = document.createElement('tr');

            const teamCellHTML = driverIndex === 0
                ? `<td class="team-cell stats-clickable" data-team="${teamName}" rowspan="${drivers.length}">
                       <img src="${teamLogo}" alt="${teamName}" class="stats-team-logo" onerror="this.style.display='none'">
                   </td>`
                : '';

            tr.innerHTML = `
                ${teamCellHTML}
                <td class="driver-cell stats-driver-clickable" data-driver-id="${driver.id}" data-team="${teamName}">
                    <img src="Images/Flags/${driver.country}.svg" alt="" title="${getCountryName(driver.country)}" class="stats-flag">
                    <span class="driver-fullname">${driver.name}</span>
                    <span class="driver-shortname">${driver.namem}</span>
                </td>
                <td class="engine-cell ${getStatusClass(data.ice, ENGINE_LIMITS.ice)}">${data.ice}</td>
                <td class="engine-cell ${getStatusClass(data.tc, ENGINE_LIMITS.tc)}">${data.tc}</td>
                <td class="engine-cell ${getStatusClass(data.exh, ENGINE_LIMITS.exh)}">${data.exh}</td>
                <td class="engine-cell ${getStatusClass(data.mguk, ENGINE_LIMITS.mguk)}">${data.mguk}</td>
                <td class="engine-cell ${getStatusClass(data.es, ENGINE_LIMITS.es)}">${data.es}</td>
                <td class="engine-cell ${getStatusClass(data.puce, ENGINE_LIMITS.puce)}">${data.puce}</td>
                <td class="engine-cell ${getStatusClass(data.puanc, ENGINE_LIMITS.puanc)}">${data.puanc}</td>
            `;
            tbody.appendChild(tr);
        });
    });

    table.appendChild(tbody);
    tableContainer.appendChild(table);
    wrapper.appendChild(tableContainer);

    const clearHighlights = () => {
        tbody.querySelectorAll('.team-cell.hovered').forEach(el => el.classList.remove('hovered'));
        tbody.querySelectorAll('.driver-cell.highlighted-single').forEach(el => el.classList.remove('highlighted-single'));
        tbody.querySelectorAll('.driver-cell.highlighted-with-team').forEach(el => el.classList.remove('highlighted-with-team'));
        tbody.querySelectorAll('.engine-cell').forEach(el => { el.style.backgroundColor = ''; });
    };

    const highlightTeamDrivers = teamName => {
        tbody.querySelectorAll('.driver-cell').forEach(cell => {
            if (cell.dataset.team === teamName) {
                cell.classList.add('highlighted-with-team');
                const tr = cell.closest('tr');
                tr?.querySelectorAll('.engine-cell').forEach(engineCell => {
                    engineCell.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                });
            }
        });
    };

    tbody.addEventListener('mouseover', e => {
        const teamCell = e.target.closest('.team-cell');
        const driverCell = e.target.closest('.driver-cell');

        clearHighlights();

        if (teamCell) {
            const teamName = teamCell.dataset.team;
            highlightTeamDrivers(teamName);
            teamCell.classList.add('hovered');
        } else if (driverCell) {
            const tr = driverCell.closest('tr');
            if (tr) {
                driverCell.classList.add('highlighted-single');
                tr.querySelectorAll('.engine-cell').forEach(cell => {
                    cell.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                });
            }
        }
    });

    tbody.addEventListener('mouseleave', clearHighlights);

    const legend = document.createElement('div');
    legend.className = 'engine-legend';
    legend.innerHTML = `
        <span class="engine-legend-item">
            <span class="engine-legend-color at-limit"></span> Лимит достигнут
        </span>
        <span class="engine-legend-item">
            <span class="engine-legend-color over-limit"></span> Лимит превышен
        </span>
        <span style="color:#888;font-size:0.65rem;margin-left:5px;">
            Лимиты: ICE/TC/EXH:4, MGU-K/ES/PU-CE:3, PU-ANC:6
        </span>
    `;
    wrapper.appendChild(legend);

    const note = document.createElement('div');
    note.className = 'engine-note';
    note.innerHTML = `
        <span class="engine-note-icon">🛈</span>
        <span class="engine-note-text">
        •Установка сверх лимита - штраф: потеря 10 позиций, далее по 5.<br>
        •При сумме штрафов более 15 позиций - старт с последней позиции.
        </span>
    `;
    wrapper.appendChild(note);

    const abbrevNote = document.createElement('div');
    abbrevNote.className = 'engine-abbrev-note';
    abbrevNote.innerHTML = `
        <span class="engine-abbrev-text">
            <span class="abbrev-item"><span class="abbrev-code">ICE</span> - двигатель внутреннего сгорания</span>
            <span class="abbrev-item"><span class="abbrev-code">MGU-K</span> - кинетический мотор-генератор</span>
            <span class="abbrev-item"><span class="abbrev-code">TC</span> - турбонагнетатель</span>
            <span class="abbrev-item"><span class="abbrev-code">EXH</span> - выхлопная система</span>
            <span class="abbrev-item"><span class="abbrev-code">ES</span> - накопитель энергии</span>
            <span class="abbrev-item"><span class="abbrev-code">PU-CE</span> - блок управляющей электроники</span>
            <span class="abbrev-item"><span class="abbrev-code">PU-ANC</span> - вспомогательные компоненты</span>
        </span>
    `;
    wrapper.appendChild(abbrevNote);

    wrapper.addEventListener('click', e => {
        const driverCell = e.target.closest('.stats-driver-clickable');
        if (driverCell) {
            const driver = findDriverById(driverCell.dataset.driverId);
            if (driver) openDriverModal(driver);
            return;
        }
        const teamCell = e.target.closest('.stats-clickable');
        if (teamCell) {
            const teamData = getTeamData(teamCell.dataset.team);
            if (teamData) openTeamModal(teamData);
        }
    });

    return wrapper;
};

const scrollToPitstopTable = element => {
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const isFullyVisible = rect.top >= 50 && rect.bottom <= windowHeight - 20;
    const isMobile = window.innerWidth <= 768;

    if (!isMobile && isFullyVisible) return;

    const headerHeight = document.querySelector('.main-header')?.offsetHeight || 60;
    const menuHeight = document.querySelector('.menu')?.offsetHeight || 50;
    const offset = headerHeight + menuHeight + 20;

    const startPosition = window.pageYOffset;
    const targetPosition = Math.max(0, rect.top + window.pageYOffset - offset);
    const distance = targetPosition - startPosition;
    const duration = 600;
    let startTime = null;

    const smoothScroll = timestamp => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const ease = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(0, startPosition + distance * ease);
        if (progress < 1) requestAnimationFrame(smoothScroll);
    };

    requestAnimationFrame(smoothScroll);
};

const highlightPitstopTable = () => {
    const pitstopWrapper = document.querySelector('.stats-table-wrapper:has(.pitstop-table)');
    if (!pitstopWrapper) return;

    pitstopWrapper.classList.add('highlight-pitstop');
    setTimeout(() => pitstopWrapper.classList.remove('highlight-pitstop'), 3000);
};

const navigateToStatsWithPitstopHighlight = () => {
    let statsBtn = null;
    document.querySelectorAll('.menu-item').forEach(btn => {
        if (btn.dataset.tab === 'stats') statsBtn = btn;
    });

    if (!statsBtn) return;

    statsBtn.click();

    let attempts = 0;
    const maxAttempts = 20;

    const checkForTable = setInterval(() => {
        attempts++;
        const pitstopWrapper = document.querySelector('.stats-table-wrapper:has(.pitstop-table)');

        if (pitstopWrapper || attempts >= maxAttempts) {
            clearInterval(checkForTable);
            if (!pitstopWrapper) return;

            const isMobile = window.innerWidth <= 768;
            const delay = isMobile ? 400 : 250;

            setTimeout(() => {
                highlightPitstopTable();
                setTimeout(() => scrollToPitstopTable(pitstopWrapper), 100);
            }, delay);
        }
    }, 150);
};
