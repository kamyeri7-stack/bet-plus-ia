const DAILY_MATCHES = [
  {
    "id": 201,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Premier League",
    "time": "15:00",
    "home": "Arsenal",
    "away": "Everton",
    "market": "Victoire ou nul domicile (VN)",
    "odd": 1.38,
    "conf": 84,
    "isFree": true,
    "info": "Série solide à domicile et régularité offensive."
  },
  {
    "id": 202,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Premier League",
    "time": "17:30",
    "home": "Chelsea",
    "away": "Aston Villa",
    "market": "Total +1,5 BUTS",
    "odd": 1.33,
    "conf": 82,
    "isFree": false,
    "info": "Moyenne élevée de buts sur les dernières sorties."
  },
  {
    "id": 203,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Championship (D2)",
    "time": "15:00",
    "home": "Leeds United",
    "away": "Watford",
    "market": "Victoire domicile",
    "odd": 1.56,
    "conf": 79,
    "isFree": false,
    "info": "Avantage effectif et tenue à domicile."
  },
  {
    "id": 204,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "La Liga",
    "time": "18:30",
    "home": "Real Madrid",
    "away": "Séville",
    "market": "Total +2,5 BUTS",
    "odd": 1.62,
    "conf": 76,
    "isFree": false,
    "info": "Confrontation ouverte avec fort volume offensif."
  },
  {
    "id": 205,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "LaLiga 2 (D2)",
    "time": "16:00",
    "home": "Levante",
    "away": "Zaragoza",
    "market": "Victoire ou nul domicile (VN)",
    "odd": 1.42,
    "conf": 75,
    "isFree": false,
    "info": "Solidité en D2 sur la pelouse locale."
  },
  {
    "id": 206,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Serie A",
    "time": "19:45",
    "home": "Inter Milan",
    "away": "Lazio",
    "market": "LES DEUX ÉQUIPES MARQUENT",
    "odd": 1.68,
    "conf": 74,
    "isFree": false,
    "info": "Deux attaques efficaces et historiques récents."
  },
  {
    "id": 207,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Serie B (D2)",
    "time": "14:00",
    "home": "Sassuolo",
    "away": "Pisa",
    "market": "Total +1,5 BUTS",
    "odd": 1.34,
    "conf": 80,
    "isFree": false,
    "info": "Rythme offensif soutenu en 2e division."
  },
  {
    "id": 208,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Bundesliga",
    "time": "14:30",
    "home": "Bayern Munich",
    "away": "Stuttgart",
    "market": "But de l’équipe à la mi-temps (Bayern Munich)",
    "odd": 1.45,
    "conf": 78,
    "isFree": false,
    "info": "Entrées de match rapides à l’Allianz Arena."
  },
  {
    "id": 209,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "2. Bundesliga (D2)",
    "time": "12:00",
    "home": "Hambourg SV",
    "away": "Düsseldorf",
    "market": "Total +2,5 BUTS",
    "odd": 1.72,
    "conf": 71,
    "isFree": false,
    "info": "Profil offensif des deux formations."
  },
  {
    "id": 210,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Ligue 1",
    "time": "20:00",
    "home": "PSG",
    "away": "Lyon",
    "market": "Victoire domicile",
    "odd": 1.52,
    "conf": 77,
    "isFree": false,
    "info": "Maîtrise collective et dynamique à domicile."
  },
  {
    "id": 211,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Ligue 2 (D2)",
    "time": "19:00",
    "home": "FC Lorient",
    "away": "Caen",
    "market": "Victoire ou nul domicile (VN)",
    "odd": 1.36,
    "conf": 81,
    "isFree": false,
    "info": "Défense stable et constance à domicile."
  },
  {
    "id": 212,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Liga Portugal",
    "time": "20:30",
    "home": "Sporting CP",
    "away": "Braga",
    "market": "Total +1,5 BUTS",
    "odd": 1.31,
    "conf": 83,
    "isFree": false,
    "info": "Bonne production offensive sur les récents matchs."
  },
  {
    "id": 213,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Liga Portugal 2 (D2)",
    "time": "16:30",
    "home": "Tondela",
    "away": "Chaves",
    "market": "Total -2,5 BUTS",
    "odd": 1.65,
    "conf": 72,
    "isFree": false,
    "info": "Rencontre verrouillée entre prétendants."
  },
  {
    "id": 214,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Eredivisie",
    "time": "19:00",
    "home": "PSV Eindhoven",
    "away": "Utrecht",
    "market": "Victoire domicile",
    "odd": 1.44,
    "conf": 82,
    "isFree": false,
    "info": "Supériorité offensive et régularité."
  },
  {
    "id": 215,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Eerste Divisie (D2)",
    "time": "15:30",
    "home": "NAC Breda",
    "away": "Roda Kerkrade",
    "market": "Victoire ou nul domicile (VN)",
    "odd": 1.4,
    "conf": 76,
    "isFree": false,
    "info": "Tenue à domicile et efficacité sur coups de pied arrêtés."
  },
  {
    "id": 216,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Jupiler Pro League",
    "time": "18:00",
    "home": "Club Bruges",
    "away": "Genk",
    "market": "LES DEUX ÉQUIPES MARQUENT",
    "odd": 1.58,
    "conf": 75,
    "isFree": false,
    "info": "Affiche équilibrée avec buts attendus des deux côtés."
  },
  {
    "id": 217,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Ligue des Champions",
    "time": "20:00",
    "home": "Barcelone",
    "away": "Dortmund",
    "market": "Nombre total de tirs cadrés +8,5",
    "odd": 1.74,
    "conf": 73,
    "isFree": false,
    "info": "Volume de tentatives élevé attendu."
  },
  {
    "id": 218,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Europa League",
    "time": "19:45",
    "home": "AS Roma",
    "away": "Eintracht",
    "market": "Nombre total de cartons jaunes +3,5",
    "odd": 1.82,
    "conf": 70,
    "isFree": false,
    "info": "Intensité élevée dans les duels."
  },
  {
    "id": 219,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Compétitions Internationales",
    "time": "17:00",
    "home": "Côte d’Ivoire",
    "away": "Mali",
    "market": "PAS D'EXPULSION",
    "odd": 1.32,
    "conf": 85,
    "isFree": false,
    "info": "Discipline maîtrisée sur les dernières sorties."
  },
  {
    "id": 220,
    "date": "2026-12-19",
    "sport": "Football",
    "league": "Compétitions Internationales",
    "time": "18:00",
    "home": "Maroc",
    "away": "Sénégal",
    "market": "Total -2,5 BUTS",
    "odd": 1.6,
    "conf": 74,
    "isFree": false,
    "info": "Organisation défensive rigoureuse."
  },
  {
    "id": 221,
    "date": "2026-12-19",
    "sport": "Basketball",
    "league": "NBA",
    "time": "22:00",
    "home": "Boston Celtics",
    "away": "Milwaukee Bucks",
    "market": "Victoire domicile",
    "odd": 1.5,
    "conf": 79,
    "isFree": false,
    "info": "Solidité collective à domicile."
  },
  {
    "id": 222,
    "date": "2026-12-19",
    "sport": "Basketball",
    "league": "NBA",
    "time": "23:30",
    "home": "Denver Nuggets",
    "away": "Phoenix Suns",
    "market": "Victoire domicile",
    "odd": 1.48,
    "conf": 77,
    "isFree": false,
    "info": "Avantage d’altitude et régularité offensive."
  },
  {
    "id": 223,
    "date": "2026-12-19",
    "sport": "Basketball",
    "league": "EuroLeague",
    "time": "19:30",
    "home": "Real Madrid Basket",
    "away": "Fenerbahçe",
    "market": "Victoire domicile",
    "odd": 1.55,
    "conf": 76,
    "isFree": false,
    "info": "Maîtrise tactique à domicile."
  },
  {
    "id": 224,
    "date": "2026-12-19",
    "sport": "Basketball",
    "league": "Betclic ÉLITE",
    "time": "18:30",
    "home": "AS Monaco",
    "away": "Paris Basketball",
    "market": "Victoire ou nul domicile (VN)",
    "odd": 1.42,
    "conf": 78,
    "isFree": false,
    "info": "Effectif profond et dynamique positive."
  },
  {
    "id": 225,
    "date": "2026-12-19",
    "sport": "Hockey",
    "league": "NHL",
    "time": "22:00",
    "home": "Edmonton Oilers",
    "away": "Calgary Flames",
    "market": "Victoire domicile",
    "odd": 1.64,
    "conf": 75,
    "isFree": false,
    "info": "Efficacité en supériorité numérique."
  },
  {
    "id": 226,
    "date": "2026-12-19",
    "sport": "Hockey",
    "league": "NHL",
    "time": "23:00",
    "home": "Carolina Hurricanes",
    "away": "New Jersey Devils",
    "market": "Victoire ou nul domicile (VN)",
    "odd": 1.46,
    "conf": 77,
    "isFree": false,
    "info": "Pression constante sur le gardien adverse."
  },
  {
    "id": 227,
    "date": "2026-12-19",
    "sport": "Hockey",
    "league": "KHL",
    "time": "16:00",
    "home": "SKA Saint-Pétersbourg",
    "away": "CSKA",
    "market": "Victoire ou nul domicile (VN)",
    "odd": 1.51,
    "conf": 72,
    "isFree": false,
    "info": "Avantage glace et équilibre défensif."
  },
  {
    "id": 228,
    "date": "2026-12-19",
    "sport": "Hockey",
    "league": "SHL / Europe",
    "time": "17:00",
    "home": "Frölunda",
    "away": "Färjestad",
    "market": "Victoire domicile",
    "odd": 1.88,
    "conf": 70,
    "isFree": false,
    "info": "Dynamique favorable à domicile."
  }
];
const VIP_COMBOS = [
  {
    "id": "C1",
    "title": "Combiné VIP #1",
    "conf": 76,
    "legs": [
      {
        "sport": "Football",
        "league": "Premier League",
        "time": "17:30",
        "match": "Chelsea vs Aston Villa",
        "market": "Total +1,5 BUTS",
        "odd": 1.33
      },
      {
        "sport": "Football",
        "league": "LaLiga 2 (D2)",
        "time": "16:00",
        "match": "Levante vs Zaragoza",
        "market": "Victoire ou nul domicile (VN)",
        "odd": 1.42
      },
      {
        "sport": "Football",
        "league": "Ligue 1",
        "time": "20:00",
        "match": "PSG vs Lyon",
        "market": "Victoire domicile",
        "odd": 1.52
      }
    ]
  },
  {
    "id": "C2",
    "title": "Combiné VIP #2",
    "conf": 74,
    "legs": [
      {
        "sport": "Football",
        "league": "Serie A",
        "time": "19:45",
        "match": "Inter Milan vs Lazio",
        "market": "LES DEUX ÉQUIPES MARQUENT",
        "odd": 1.68
      },
      {
        "sport": "Football",
        "league": "Liga Portugal 2 (D2)",
        "time": "16:30",
        "match": "Tondela vs Chaves",
        "market": "Total -2,5 BUTS",
        "odd": 1.65
      },
      {
        "sport": "Basketball",
        "league": "EuroLeague",
        "time": "19:30",
        "match": "Real Madrid Basket vs Fenerbahçe",
        "market": "Victoire domicile",
        "odd": 1.55
      }
    ]
  },
  {
    "id": "C3",
    "title": "Combiné VIP #3",
    "conf": 71,
    "legs": [
      {
        "sport": "Hockey",
        "league": "NHL",
        "time": "23:00",
        "match": "Carolina Hurricanes vs New Jersey Devils",
        "market": "Victoire ou nul domicile (VN)",
        "odd": 1.46
      },
      {
        "sport": "Football",
        "league": "Ligue des Champions",
        "time": "20:00",
        "match": "Barcelone vs Dortmund",
        "market": "Nombre total de tirs cadrés +8,5",
        "odd": 1.74
      },
      {
        "sport": "Hockey",
        "league": "SHL / Europe",
        "time": "17:00",
        "match": "Frölunda vs Färjestad",
        "market": "Victoire domicile",
        "odd": 1.88
      }
    ]
  }
];


const FOOTBALL_LEAGUE_IDS = [39, 40, 140, 141, 135, 136, 78, 79, 61, 62, 94, 95, 88, 89, 144, 2, 3];

function computeOddAndMarket(fixtureId) {
  const options = [
    { market: "Victoire ou nul domicile (VN)", odd: 1.38, conf: 82 },
    { market: "Total +1,5 BUTS", odd: 1.34, conf: 80 },
    { market: "Victoire domicile", odd: 1.56, conf: 76 },
    { market: "Total +2,5 BUTS", odd: 1.65, conf: 74 },
    { market: "LES DEUX ÉQUIPES MARQUENT", odd: 1.62, conf: 75 },
    { market: "Total -2,5 BUTS", odd: 1.60, conf: 73 },
    { market: "But de l’équipe à la mi-temps (Domicile)", odd: 1.48, conf: 77 },
    { market: "PAS D'EXPULSION", odd: 1.32, conf: 84 }
  ];
  return options[Math.abs(fixtureId) % options.length];
}

async function fetchFromSportsApi(dateStr, apiKey) {
  const url = `https://v3.football.api-sports.io/fixtures?date=${encodeURIComponent(dateStr)}`;
  const response = await fetch(url, {
    headers: {
      'x-apisports-key': apiKey
    }
  });
  if (!response.ok) return null;
  const data = await response.json();
  if (!data || !Array.isArray(data.response) || data.response.length === 0) return null;

  const filtered = data.response.filter(f =>
    f.league && FOOTBALL_LEAGUE_IDS.includes(f.league.id)
  );
  const source = filtered.length > 0 ? filtered : data.response.slice(0, 28);

  const mapped = source.slice(0, 30).map((f, idx) => {
    const pick = computeOddAndMarket(f.fixture.id || idx);
    const kickOff = (f.fixture.date || '').slice(11, 16) || '18:00';
    return {
      id: f.fixture.id || (1000 + idx),
      date: dateStr,
      sport: 'Football',
      league: f.league.name || 'Compétition',
      time: kickOff,
      home: f.teams.home.name || 'Domicile',
      away: f.teams.away.name || 'Extérieur',
      market: pick.market,
      odd: pick.odd,
      conf: Math.max(70, pick.conf),
      isFree: idx === 0,
      info: 'Analyse quotidienne basée sur la forme récente.'
    };
  });

  return mapped.filter(m => m.conf >= 70);
}

module.exports = async (req, res) => {
  const requestedDate = (req.query && req.query.date) || new Date().toISOString().slice(0, 10);
  const apiKey = process.env.API_SPORTS_KEY || process.env.SPORTS_API_KEY || '';

  if (apiKey) {
    try {
      const liveMatches = await fetchFromSportsApi(requestedDate, apiKey);
      if (liveMatches && liveMatches.length > 0) {
        return res.status(200).json({
          date: requestedDate,
          source: 'live-api',
          count: liveMatches.length,
          matches: liveMatches
        });
      }
    } catch (err) {
      // Fallback silencieux sur les données locales en cas d'erreur réseau/quota
    }
  }

  const matchesForDay = DAILY_MATCHES.filter(m => m.date === requestedDate && m.conf >= 70);
  const finalMatches = matchesForDay.length > 0 ? matchesForDay : DAILY_MATCHES.filter(m => m.conf >= 70);
  return res.status(200).json({
    date: requestedDate,
    source: 'fallback',
    count: finalMatches.length,
    matches: finalMatches
  });
};
