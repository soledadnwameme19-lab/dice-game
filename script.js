'use strict';

// select all needed elements
//select the players
const player0E1 = document.querySelector(".player--0");
const player1E1 = document.querySelector(".player--1");

// select the scores
const score0E1 = document.querySelector("#score--0");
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

 
 // Stating conditions
 const init = function(){
    scores = [0, 0]; //set total scores for both player's zone
    currentScore = 0; //set current score of the player currently playing to zero
    activePlayer = 0; //set active player to zero
    playing = true; // set a player that is currently playing

    score0E1.textContent = 0; //set and display the starting score
    score1E1.textContent = 0; // set and display the starting score
    current0E1.textContent = 0; // display the starting current score of palyer 1
    current1E1.textContent = 0; // display the starting current score of player 2

    diceE1.classList.add("hidden"); // hides the dice at the start of the game
    player0E1.classList.remove("player--winner"); // remove player 1 as the winner
    player1E1.classList.remove("player--winner"); // remove player 2 as the winner
    player0E1.classList.add("player--active"); // make player 1 the first player to play
    player1E1.classList.remove("player--active"); // remove player 2 as the first player
 }
 init();

 /**
  * function to display switch player based on their colours
  */
 const switchPlayer = function(){
      // get the current active player class
      document.getElementById(`current--${activePlayer}`).textContent = 0;

      // set the current score to zero to start counting again from 1
      currentScore = 0;

      // switch to the next player css class
      activePlayer = activePlayer === 0 ? 1 : 0;

      player0E1.classList.toggle('player-active');
      player1E1.classList.toggle('player-active');
 }
    

       //ROLLING THE DICE
      btnRoll.addEventListener('click', function(){
         //generate a random dice roll
         const dice = Math.trunc(Math.random() * 6 + 1);

         //display dice
         diceE1.classList.remove('hidden');
         diceE1.src = `dice-${dice}.png`;

         if (dice != 1){
            currentScore += dice;

            document.getElementById(`current--${activePlayer}`)
         }
         else{
            switchPlayer();
         }
      });
btnHold.addEventListener('click', function(){

   // add current score to active player's score
   scores[activePlayer] += currentScore;

   document.getElementById(`score--${activePlayer}`).textContent = score[activePlayer];

   // check if active player's score is >= 100
   if (scores[activePlayer] >= 100){
      playing = false;
      dice.classList.add('hidden');
   }
});

         
