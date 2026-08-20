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
  
  if (player1Input === player2Input) {

    return "It's a tie!";

  }
  
  if (player1Input === 'rock' && player2Input === 'scissor') {

    return "Player 1 Wins!";

  } 
  
  if (player1Input === 'rock' && player2Input === 'paper') {

    return "Player 2 Wins!";

  }

  if (player1Input === 'paper' && player2Input === 'rock' ) {

    return "Player 1 Wins!";

  }

  if (player1Input === 'paper' && player2Input === 'scissor' ) {

    return "Player 2 Wins!";

  }

  if (player1Input === 'scissor' && player2Input === 'paper') {

    return "Player 1 Wins!";

  }

  if (player1Input === 'scissor' && player2Input === 'rock') {

    return "Player 2 Wins!";

  }


}


  



// try calling the function yourself.
// After you've tried your function with different inputs, comment out any
// lines that print to the console in this file and run the tests!

const whoWins = console.log(determineWinner('paper', 'scissor'));

whoWins