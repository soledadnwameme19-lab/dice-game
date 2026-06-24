'use strict';

// select all needed elements
//select the players
const player0E1 = document.querySelector(".player--0");
const player1E1 = document.querySelector(".player--1");

// select the scores
const sorce0E1 = document.querySelector("#score--0");
const score1E1 = document.querySelector("#score--1");

// select the current players
const current0E1 = document.getElementById("current--0");
const current1E1 = document.getElementById("current--1");

// select the dice
 const diceE1 = document.querySelector(".dice"); 

 // select the buttons (New Game, Hold and Roll Dice)
 const btnNew = document.querySelector(".btn--new");
 const btnRoll = document.querySelector(".btn--roll");
 const btnHold = document.querySelector(".btn--hold");
 
 // create the dynamic variables (variables that changes)
 let scores, currentScore, activePlayer, playing;
