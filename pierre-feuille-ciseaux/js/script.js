
const choices = ["pierre", "feuille", "ciseaux"];
const emoji = { pierre: "✊", feuille: "✋", ciseaux: "✌️" };
let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;
let gameFinished = false;


function getWinner(player, computer) {
  if (player === computer) return "égalité";
  if (
    (player === "pierre" && computer === "ciseaux") ||
    (player === "feuille" && computer === "pierre") ||
    (player === "ciseaux" && computer === "feuille")
  ) return "joueur";
  return "ordinateur";
}


function updateScore() {
  document.getElementById("player-score").textContent = playerScore;
  document.getElementById("computer-score").textContent = computerScore;
}


function playRound(playerChoice) {
  if (gameFinished) return;

  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  const winner = getWinner(playerChoice, computerChoice);
  roundNumber++;

  let message;
  if (winner === "joueur") {
    playerScore++;
    message = "Bravo, tu remportes cette manche !";
  } else if (winner === "ordinateur") {
    computerScore++;
    message = "L'ordinateur remporte cette manche.";
  } else {
    message = "Égalité !";
  }

  document.getElementById("round-message").textContent = message;
  document.getElementById("round-detail").textContent =
    "Toi : " + emoji[playerChoice] + " " + playerChoice +
    " · Ordinateur : " + emoji[computerChoice] + " " + computerChoice;
  updateScore();

  const historyItem = document.createElement("li");
  historyItem.textContent = "Manche " + roundNumber + " : " + playerChoice +
    " contre " + computerChoice + " — " + (winner === "joueur" ? "gagnée" : winner === "ordinateur" ? "perdue" : "égalité");
  const historyList = document.getElementById("history-list");
  if (roundNumber === 1) historyList.innerHTML = "";
  historyList.prepend(historyItem);

  if (playerScore === 5 || computerScore === 5) {
    gameFinished = true;
    document.getElementById("round-message").textContent =
      playerScore === 5 ? "🎉 Tu gagnes la partie !" : "L'ordinateur gagne la partie.";
    document.getElementById("round-detail").textContent = "Clique sur Réinitialiser pour recommencer.";
  }
}


document.querySelectorAll(".choice").forEach(function (button) {
  button.addEventListener("click", function () {
    playRound(button.dataset.choice);
  });
});


document.getElementById("reset-button").addEventListener("click", function () {
  playerScore = 0;
  computerScore = 0;
  roundNumber = 0;
  gameFinished = false;
  updateScore();
  document.getElementById("round-message").textContent = "Le premier à 5 points gagne la partie.";
  document.getElementById("round-detail").textContent = "Fais ton premier choix.";
  document.getElementById("history-list").innerHTML = "<li>Pas encore de manche jouée.</li>";
});
