/* Stux's current team, maintained by Claude. Loaded by app.js: whenever `version` is newer than the one last applied in this browser,
   the team, chips, budget, free transfers and baseline below replace what's stored. Points log, transfers and price overrides are kept.
   `otherTeams` records the T1/T3 line-ups for reference; the tracker manages the main team (T2) only. */
window.F1SEED = {
  "version": "2026-11-27T12:00:00Z",
  "team": {
    "drivers": [
      "antonelli",
      "lawson",
      "alonso",
      "gasly",
      "bortoleto"
    ],
    "constructors": [
      "ferrari",
      "mercedes"
    ],
    "boost": "antonelli",
    "name": "Stux Racing"
  },
  "chipsUsed": {
    "nonegative": 15,
    "3x": 16,
    "limitless": 18,
    "wildcard": 19
  },
  "budget": 122.8,
  "freeTransfers": 3,
  "baseline": {
    "round": 21,
    "date": "2026-11-27T12:00:00Z",
    "points": 0,
    "rank": null,
    "budget": 122.8,
    "free": 3
  },
  "otherTeams": [
    {
      "name": "Stuxnet Racing",
      "slot": "T1",
      "drivers": [
        "lawson",
        "gasly",
        "antonelli",
        "albon",
        "bortoleto"
      ],
      "constructors": [
        "mercedes",
        "ferrari"
      ],
      "boost": "antonelli",
      "bank": 0.0,
      "freeTransfers": 3
    },
    {
      "name": "Stux outsiders",
      "slot": "T3",
      "drivers": [
        "antonelli",
        "hamilton",
        "bearman",
        "leclerc",
        "bortoleto"
      ],
      "constructors": [
        "haas",
        "rb"
      ],
      "boost": "antonelli",
      "bank": 0.7,
      "freeTransfers": 3
    }
  ]
};
