let userScore = 0;
let compScore = 0;

const options = document.querySelectorAll(".option");
const msg = document.querySelector("#message");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#computer-score");



const showWinner = (userWin) => {
  if(userWin){
    userScore++;
    userScorePara.innerText = userScore;
    console.log("You Win!");
    msg.innerText = "You Win!";
    msg.style.backgroundColor = "green";
  }
  else {
    compScore++;
    compScorePara.innerText = compScore;
    console.log("You Lose!");
    msg.innerText = "You Lose!";
    msg.style.backgroundColor = "red";
  }
}

const generateCompChoice = () => {
  const choices = ["rock","paper","scissor"];
  const randomIndex = Math.floor(Math.random()*3);
  return choices[randomIndex];
}

//.
const playGame = (userChoice) => {
  console.log("User Choice =",userChoice);

  const compChoice = generateCompChoice();
  console.log("Computer Choice =",compChoice);

  if(userChoice == compChoice){
    //Draw
    console.log("It is draw.");
    msg.innerText = "Game is draw. Play again!";
    msg.style.backgroundColor = "blue";
  } else {
    let userWin  = true;
    if (userChoice === "rock"){
      //scissors, paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper"){
      //rock, scissors
      userWin = compChoice === "scissor" ? false : true;
    } else{
      //rock, paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin);
  }
};


options.forEach((option) => {
  console.log(option);
  option.addEventListener("click", () =>{
    const userChoice = option.getAttribute("id");
    playGame(userChoice);                        //.
  });
});


