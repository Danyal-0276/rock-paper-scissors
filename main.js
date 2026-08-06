let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#User-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randInd = Math.floor(Math.random() * 3);
    return options[randInd];
}
const drawGame = () => {
    msg.innerText = "Game Was Draw, Play Again!";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    console.log("User Choice: ", userChoice);
    console.log("Comp Choice: ", compChoice);

    if (userChoice === compChoice) { // Draw Game
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            if (compChoice === "paper") {
                userWin = false;
            } else { // compChoice === scissors
                userWin = true;
            }
        } else if (userChoice === "paper") {
            if (compChoice === "rock") {
                userWin = true;
            } else { // compChoice === scissors
                userWin = false;
            }
        } else { // userChoice === "scissors"
            if (compChoice === "rock") {
                userWin = false;
            } else { // compChoice === paper
                userWin = true;
            }
        }
        showWinner(userWin, userChoice, compChoice);
    }
}



choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
