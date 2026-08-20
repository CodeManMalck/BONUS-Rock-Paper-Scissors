// Implement a function, determineWinner, that returns the winner of a round of rock-paper-scissors.

// The rules of the game are
// - rock beats scissor
// - scissor beats paper
// - paper beats rock

// if player 1 wins, return "Player 1 wins".
// if player 2 wins, return "Player 2 wins".
// If it is a tie, return "Tie".

// Example: determineWinner("rock", "paper") -> "Player 2 wins"

// Bonus (untested) - can you make the program ignore the capitalization of the input? For example, "ROCK" should be treated the same as "rock" and rocK"

export function determineWinner(player1Input, player2Input) {

let input1 = player1Input.toLowerCase()
let input2 = player2Input.toLowerCase()


  if (input1 === input2) {

    return "It's a tie!";

  }
  
  if (input1 === 'rock' && input2 === 'scissor') {

    return "Player 1 Wins!";

  } 
  
  if (input1 === 'rock' && input2 === 'paper') {

    return "Player 2 Wins!";

  }

  if (input1 === 'paper' && input2 === 'rock' ) {

    return "Player 1 Wins!";

  }

  if (input1 === 'paper' && input2 === 'scissor' ) {

    return "Player 2 Wins!";

  }

  if (input1 === 'scissor' && input2 === 'paper') {

    return "Player 1 Wins!";

  }

  if (input1 === 'scissor' && input2 === 'rock') {

    return "Player 2 Wins!";

  }


}

// try calling the function yourself.
// After you've tried your function with different inputs, comment out any
// lines that print to the console in this file and run the tests!

const whoWins = console.log(determineWinner('scisSOR', 'sCiSSoR'));

whoWins

/* I hit the same exact problem Yash pointed out from Code Ramp+
I didn't capitalize the C in .toLowerCase and I was stuck for like
8 minutes because I was sure I wrote the code right so I was getting
annoyed xD */