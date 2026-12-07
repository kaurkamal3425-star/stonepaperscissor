let userScore = 0;
let compScore = 0;

const choices = ["rock", "paper", "scissors"];

const playerDisplay = document.querySelector("#playerDisplay");
const computerDisplay = document.querySelector("#computerDisplay");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const showWinner = (playerWin, playerChoice, computerChoice) => {

    if (playerWin) {
        // console.log("You win!");
        msg.innerText = `You win! Your ${playerChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";

        userScorePara.style.color = "green";
        compScorePara.style.color = "#081b31";

        userScore++;
        userScorePara.innerText = userScore;
    } 
    else {
        // console.log("You lose!");
        msg.innerText = `You lost! ${computerChoice} beats your ${playerChoice}`;
        msg.style.backgroundColor = "red";

        userScorePara.style.color = "#081b31";
        compScorePara.style.color = "red";

        compScore++;
        compScorePara.innerText = compScore;
    }
};

function playGame(playerChoice) {

    const computerChoice = choices[Math.floor(Math.random() * 3)];

    if(playerChoice === computerChoice) {

        msg.innerText = "Game was draw. Play again.";
        msg.style.backgroundColor = "#081b31";

        userScorePara.style.color = "#081b31";
        compScorePara.style.color = "#081b31";
    }
    else {

        let result;

        switch(playerChoice) {

            case "rock":
            //    result = (computerChoice === "scissors") ? "YOU WIN!" : "YOU LOSE!";
               result = (computerChoice === "scissors") ? true : false;
               break;

            case "paper":
               result = (computerChoice === "rock") ? true : false;
               break;   

            case "scissors":
               result = (computerChoice === "paper") ? true : false;
               break;   
       } 

        let playerWin = (result === true);

        showWinner(playerWin, playerChoice, computerChoice); 
    } 

    playerDisplay.textContent = `Player: ${playerChoice}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
}    