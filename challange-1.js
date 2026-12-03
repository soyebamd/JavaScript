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

console.log("---Logical and assginment oparator---");

const playersArr = [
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
];

for (const ss of playersArr) {
  console.log(ss);
}
