const { use } = require("react");

function log(message) {
  const logArea = document.getElementById("logArea");
  logArea.innerHTML += message + "\n";
  logArea.scrollTop = logArea.scrollHeight;
}

function OpeningCeremony(callback) {
  log("🏁 Let the games begin!");
  const score = {
    red: 0,
    blue: 0,
    green: 0,
    yellow: 0,
  };
  setTimeout(() => {
    log(
      "Opening Ceremony completed. Initial Scores:\n" + JSON.stringify(score)
    );
    callback(score);
  }, 1000);
}

function Race100M(score, callback) {
  log("\n🏃‍♂️ Race100M is starting...");
  setTimeout(() => {
    const receResults = {
      red: Math.floor(Math.random() * 6) + 10,
      blue: Math.floor(Math.random() * 6) + 10,
      green: Math.floor(Math.random() * 6) + 10,
      yellow: Math.floor(Math.random() * 6) + 10,
    };
    log("Race100M Times:\n" + JSON.stringify(receResults));
    const sorted = Object.entries(receResults).sort((a, b) => a[1] - b[1]);

    const [first, second] = sorted;
    score[first[0]] += 50;
    score[second[0]] += 25;
    log("Updated Scores after Race100M:\n" + JSON.stringify(score));
    callback(score);
  }, 3000);
}

function LongJump(score, callback) {
  log("\n🏃‍♂️ LongJump is starting...");
  setTimeout(() => {
    const colors = ["red", "blue", "green", "yellow"];
    const selected = colors[Math.floor(Math.random() * colors.length)];

    score[selected] += 150;
    log(`LongJump winner is ${selected}! +150 points`);
    log("Updated Scores after LongJump:\n" + JSON.stringify(score));
    callback(score);
  }, 2000);
}

function HighJump(score, callback) {
  log("\n🦘 HighJump is starting...");
  const userInput = prompt(
    "Which color secured the highest jump? (red/blue/green/yellow)"
  );

  if (userInput && score.hasOwnProperty(userInput)) {
    score[userInput] += 100;
    log(`${userInput} wins the HighJump! +100 points`);
  } else {
    log("Event was cancelled or invalid input.");
  }
  log("Updated Scores after HighJump:\n" + JSON.stringify(score));

  callback(score);
}

function AwardCeremony(score) {
  log("\n🏆 Award Ceremony:");
  const sortedScores = Object.entries(score).sort((a, b) => b[1] - a[1]);
  log(`🥇 1st Place: ${sortedScores[0][0]} with ${sortedScores[0][1]} points`);
  log(`🥈 2nd Place: ${sortedScores[1][0]} with ${sortedScores[1][1]} points`);
  log(`🥉 3rd Place: ${sortedScores[2][0]} with ${sortedScores[2][1]} points`);
  log("\n🎉 Sports Day Events Completed!");
}
function startEvents() {
  document.getElementById("logArea").innerHTML = "";
  OpeningCeremony(function (score) {
    Race100M(score, function (score) {
      LongJump(score, function (score) {
        HighJump(score, function (score) {
          AwardCeremony(score);
        });
      });
    });
  });
}
