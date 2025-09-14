let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")
const userScorePara =  document.querySelector("#user-score")
const compScorePara =  document.querySelector("#comp-score")

const genCompChoice = () =>{
     //rock paper scissors
     let options=["rock","paper","scissors"]
     const randIdx=Math.floor(Math.random() * 3)      //generate random value between 0 & 1
     return options[randIdx];

}

const drawGame = () =>{
    // console.log("Game was graw !!");
    msg.innerText="Game was Draw. Play again."
    msg.style.backgroundColor = "081b31"
    
} 


const showWinner = (userWin,userChoice,compChoice) =>{
    if(userWin)
    {
        userScore++;
        userScorePara.innerText=userScore
        msg.innerText=`you win ! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green"
        
    }
    else
    {
         compScore++;
         compScorePara.innerText=compScore
         msg.innerText=`you lost !  ${compChoice} beats your ${userChoice}`
         msg.style.backgroundColor = "red"
         
    }
}


const playGame = (userChoice) =>{
     console.log("user choice is = ",userChoice);
     //generate computer choice
     const compChoice = genCompChoice();
     console.log("computer Choice = ",compChoice);

     if(userChoice === compChoice)
     {
        //draw condistion
        drawGame();
    }
     else
    {
        let userWin =true;
        if(userChoice === "rock")
            {
                //scissors,paper
               userWin = compChoice === "paper" ? false : true;
            }
        else if(userChoice === "paper")
            {
            //rock,scissors
             userWin =  compChoice ==="scissors" ?  false : true;   
            }
        else
           {
            //rock,paper
           userWin = compChoice === "rock" ? false : true;
           }
    showWinner(userWin,userChoice,compChoice)
     }
}

choices.forEach((choice) => {
    choice.addEventListener("click",() => {       //event lister to obtain a id of choice by on-click event and then start play game
        const userChoice=choice.getAttribute("id")
        //console.log("choice was clicked !!!",userChoice);
        playGame(userChoice)
    });
});

