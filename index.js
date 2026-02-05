// This file is needed to run the tests correctly. Please do not modify it. 
// The exercise is in calculateGrade.js

import { determineWinner } from './determineWinner.js';

process.stdin.on('data', input => {
  const choices = input.toString().split(',')
  
  console.log(determineWinner(choices[0], choices[1].replace('\n','')));
  process.exit();
});


