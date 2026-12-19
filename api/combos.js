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


module.exports = (req, res) => {
  const qualified = VIP_COMBOS.filter(c => c.conf >= 70);
  res.status(200).json({ count: qualified.length, combos: qualified });
};
