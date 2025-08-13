let a = "rock";
let b = "paper";
let c = "scissors";

function getComputerChoice() {
    if
 ( Math.floor((Math.random()*3)) === 0 ) {
    return a
  } else if (
    Math.floor((Math.random()*3)) === 1) {
        return b
    } else {
        return c
    }
  }


function getHumanChoice() {
    let humanChoice = prompt("Please enter one of the following: rock, paper, scissors").toLowerCase();
    if (humanChoice === a) {
        return a
    } else if 
    (humanChoice === b) {
        return b
    } else 
{
        return c 
    } 
        
    }

let humanScore = 0;
let computerScore = 0;

function playRound(humanSelection, computerSelection) {
  
   
    
        
    if ((computerSelection === a && humanSelection === b) || (computerSelection === b && humanSelection === c) || (computerSelection === c && humanSelection === a))
        {
        return ("You win!")
    } else if 
        ((computerSelection === a && humanSelection === a) || (computerSelection === b && humanSelection === b) || (computerSelection === c && humanSelection === c)) {
            return ("It is a tie")
        } else {
            return("You lose!")
        }
    } 

for (let i=1; i<=5; i++) {
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    let winner = (playRound(humanChoice, computerChoice))

 if (winner = "human") {
    humanScore++;
    console.log(`Round ${i}: You win! You chose ${humanChoice}, computer chose ${computerChoice}.`)
 }  else if (winner = "computer") {
    computerScore++;
    console.log(`Round ${i}: You lose! You chose ${humanChoice}, computer chose ${computerChoice}. `)
 } else {
    console.log(`Round ${i}: It is a tie! You both chose ${humanChoice}.`)
 }

 }
    
 console.log(`Final score:\nYou: ${humanScore} \nComputer: ${computerScore}`)
    
 


