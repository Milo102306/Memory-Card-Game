import { endTime, startTime } from "./utils/timer.js";
import { appAudio } from "./data/audioObject.js"; 
import { renderCardSummary } from "./cardGame.js";
import { createDeck, gameDeck } from "./data/cards.js";
import { resetTime } from "./utils/resetTime.js";
import { flipAllCards, unflipAllCards } from "./utils/flipAllCards.js";
import { generateRules } from "./utils/generateRule.js";
/* There is a bug that if I put the gameStates in the data folder
the game will think it is a const variable. That is why it is here*/



 
 
// This is for the title screen only it will always be there no matter what.
export function regularGameSummary() {
  generateRules();
  createDeck();
  console.log(gameDeck);
   renderCardSummary(gameDeck);
  document.querySelector('.js-start-screen') 
  .classList.add('js-animate-fade-out');
  setTimeout(() => {
    document.querySelector('.js-start-screen') 
   .classList.remove('visible');
     document.querySelector('.js-rules-screen') 
  .classList.add('visible');
  }, 1000)

  setTimeout(() => {
      document.querySelector('.js-rules-screen') 
  .classList.add('js-animate-fade-out');
  appAudio.shuffleCards.play();
  }, 6500)



  setTimeout(() => {
    document.querySelector('.js-rules-screen') 
    .classList.remove('visible');
    document.querySelector('.js-rules-screen') 
    .classList.remove('js-animate-fade-out');
   document.querySelector('.js-game-screen')
   .classList.add('visible');
   
   appAudio.mainTrack.loop = true;
   appAudio.mainTrack.volume = 0.5;
   if(appAudio.mainTrack.paused){
    appAudio.mainTrack.play();
   }
  }, 7500);
  flipAllCards();
  setTimeout(() => {
    unflipAllCards();  
    startTime();
  }, 11500);

// This is for the try again button at gameScreen

document.querySelector('.js-try-again-button').addEventListener('click', () => {
  resetTime();
  endTime()
  document.querySelector('.js-game-screen')
  .classList.add('js-animate-fade-out');
  setTimeout(()=> {
    
    createDeck();
    renderCardSummary(gameDeck);
    document.querySelector('.js-game-screen')
    .classList.remove('js-animate-fade-out');
    flipAllCards();
  }, 700);
setTimeout(() => {
  endTime();
  unflipAllCards();
  startTime();
}, 5000);

});
// This is for the quit button at gameScreen
document.querySelector('.js-quit-button').addEventListener('click', () => {
  document.querySelector('.js-game-screen') 
  .classList.add('js-animate-fade-out');

  endTime();

  setTimeout(() => {
    resetTime();
    document.querySelector('.js-game-screen')
    .classList.remove('visible');
        document.querySelector('.js-game-screen')
    .classList.remove('js-animate-fade-out');
    document.querySelector('.js-start-screen')
    .classList.remove('js-animate-fade-out');
    document.querySelector('.js-start-screen')
    .classList.add('visible');
  }, 500);

});

// This is for the scoreboard play again button

document.querySelector('.js-play-again-button').addEventListener('click',() => {
  endTime();
   document.querySelector('.js-scoreboard-screen')
  .classList.add('js-animate-fade-out');
  createDeck();
  renderCardSummary(gameDeck);  
  flipAllCards();
  setTimeout(() => {
    resetTime();

    // This is for the visibility of the name screen
    document.querySelector('.js-name-regular-screen')
    .classList.remove('js-animate-fade-out');
    
    // This is for the scoreboard
    document.querySelector('.js-scoreboard-screen')
    .classList.remove('visible');
        document.querySelector('.js-scoreboard-screen')
    .classList.remove('js-animate-fade-out');
    document.querySelector('.js-game-screen')
    .classList.remove('js-animate-fade-out');
    document.querySelector('.js-game-screen')
    .classList.add('visible');
  }, 700);

  setTimeout(() => {
  unflipAllCards();
  startTime();
}, 5000);


});

// this is for the quit score button in score screen

document.querySelector('.js-quit-score-button').addEventListener('click',() => {
  endTime();
   document.querySelector('.js-scoreboard-screen')
  .classList.add('js-animate-fade-out');


  // This allows the visibility portion to be seen again once a user beats a round.
    document.querySelector('.js-name-regular-screen')
    .classList.remove('js-animate-fade-out');

  setTimeout(() => {
    resetTime();
    document.querySelector('.js-scoreboard-screen')
    .classList.remove('visible');
        document.querySelector('.js-scoreboard-screen')
    .classList.remove('js-animate-fade-out');
    document.querySelector('.js-start-screen')
    .classList.remove('js-animate-fade-out');
    document.querySelector('.js-start-screen')
    .classList.add('visible');
  }, 500);


});

}
