const game = {
  team1: "Bayern Munich",
  team2: "Borrussia Dortmund",
  players: [
    [
      "Neuer",
      "Pavard",
      "Martinez",
      "Alaba",
      "Davies",
      "Kimmich",
      "Goretzka",
      "Coman",
      "Muller",
      "Gnarby",
      "Lewandowski",
    ],
    [
      "Burki",
      "Schulz",
      "Hummels",
      "Akanji",
      "Hakimi",
      "Weigl",
      "Witsel",
      "Hazard",
      "Brandt",
      "Sancho",
      "Gotze",
    ],
  ],
  score: "4:0",
  scored: ["Lewandowski", "Gnarby", "Lewandowski", "Hummels"],
  date: "Nov 9th, 2037",
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};
//1.
const players1 = game.players[0];
const players2 = game.players[1];

console.log(players1, players2);

//2.
const [gk, ...fieldPlayers] = players1;

console.log("golekeeper", gk, "other players", fieldPlayers);

//3.
const allPlayers = [...players1, ...players2];

console.log("all player", allPlayers);

//4.
const newPlayerForTeamA = ["Thiago", "Coutinho", "Perisic"];
const players1Final = [...players1, ...newPlayerForTeamA];

console.log("Final team A player", players1Final);

//5.

const { team1, x: draw, team2 } = game.odds;

console.log("Team odds", team1, team2, draw);

console.log("Odds", team1, draw, team2);

//6.

function printGoals(...players) {
  const scoredPlayer = [...players];

  return scoredPlayer.length;
}

//7.

console.log(printGoals(...game.scored, "soyeb ahmed", "Humans Edfd"));

//8.

// const win = team1 < team2 ? game.team1 : game.team2;

console.log(team1 < team2 && game.team1);

console.log(team1 > team2 && game.team2);

//######### Challange 2

//Example: "Goal 1: Lewandowski"
//1.

console.log(game.scored.entries());

for (const [i, goal] of game.scored.entries()) {
  console.log(`Goal ${i + 1}: ${goal}`);
}

//2.
const oddsLength = Object.entries(game.odds).length;

let defaultAvg = 0;

for (const average of Object.values(game.odds)) {
  defaultAvg += average;
}

console.log(`get avg ${defaultAvg / oddsLength}`);

//3.

for (const [key, value] of Object.entries(game.odds)) {
  const teamStr = key === "x" ? "draw" : key;

  console.log(teamStr);

  console.log(`Odd of victory ${teamStr}: ${value}`);

  // console.log(`Odd of victory ${(game[key] ||= key)}: ${value}`);
}

const scorers = {};
for (const player of game.scored) {
  scorers[player] = 1;
}

console.log(scorers);
