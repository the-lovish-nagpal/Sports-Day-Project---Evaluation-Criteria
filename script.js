let playerScore = {
  player1: 0,
  player2: 0,
  player3: 0,
  player4: 0
};

let colorscore = {
  red: 10,
  blue: 7,
  green: 5,
  yellow: 3
};

// Opening Ceremony
function OpeningCeremony(next) {
  console.log("🏆 Sports event has started!");
  console.log("Initial Scores:", playerScore);
  next(Race100M);
}

// 100M Race
function Race100M(next) {
  console.log("\n🏃 100M race started...");

  // Fixed winner for demo
  console.log("Player2 WON!!");

  playerScore.player2 += 10;
  playerScore.player3 += 7;
  playerScore.player1 += 5;
  playerScore.player4 += 3;

  console.log("Scores after 100M Race:", playerScore);

  next(LongJump);
}

// Long Jump
function LongJump(next) {
  console.log("\n🤸 LongJump started...");

  let a = Math.floor(Math.random() * 4); // 0,1,2,3
  let players = ["player1", "player2", "player3", "player4"];

  console.log(`${players[a]} WON!!`);

  // Winner gets red points, others get distributed
  if (a === 0) {
    playerScore.player1 += colorscore.red;
    playerScore.player2 += colorscore.blue;
    playerScore.player3 += colorscore.green;
    playerScore.player4 += colorscore.yellow;
  } else if (a === 1) {
    playerScore.player2 += colorscore.red;
    playerScore.player3 += colorscore.blue;
    playerScore.player4 += colorscore.green;
    playerScore.player1 += colorscore.yellow;
  } else if (a === 2) {
    playerScore.player3 += colorscore.red;
    playerScore.player4 += colorscore.blue;
    playerScore.player1 += colorscore.green;
    playerScore.player2 += colorscore.yellow;
  } else {
    playerScore.player4 += colorscore.red;
    playerScore.player1 += colorscore.blue;
    playerScore.player2 += colorscore.green;
    playerScore.player3 += colorscore.yellow;
  }

  console.log("Scores after LongJump:", playerScore);

  next(HighJump);
}

// High Jump
function HighJump(next) {
  console.log("\n🦘 HighJump started...");

  let colors = ["red", "blue", "green", "yellow"];
  let players = ["player1", "player2", "player3", "player4"];

  let index = Math.floor(Math.random() * 4);
  let selectedColor = colors[index];
  let selectedPlayer = players[index];

  console.log(`${selectedPlayer} WON with ${selectedColor} jump!`);

  playerScore[selectedPlayer] += colorscore[selectedColor];

  console.log("Scores after HighJump:", playerScore);

  next(AwardCeremony);
}

// Award Ceremony
function AwardCeremony() {
  console.log("\n🎉 Award Ceremony Started!");

  let sortedPlayers = Object.entries(playerScore)
    .sort((a, b) => b[1] - a[1]); // sort by score desc

  console.log("🏅 Final Rankings:");
  sortedPlayers.forEach(([player, score], index) => {
    console.log(`${index + 1}. ${player} with ${score} points`);
  });
}

// Start the chain
OpeningCeremony((f1) => f1((f2) => f2((f3) => f3((f4) => f4()))));
