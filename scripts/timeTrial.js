import { changeRules } from "./utils/Time Trial/generateRule.js";
import { loadFromStorage } from "./utils/Time Trial/timeTrialStorage.js";
import { createDeck, gameDeck } from "./data/cards.js";
import { appAudio } from "./data/audioObject.js"; 
import { renderCardSummary } from "./utils/Time Trial/cardGame.js";
import { flipAllCards, unflipAllCards } from "./utils/flipAllCards.js";
import { startReverseTime, resetTime, endTime } from "./utils/Time Trial/reverseTimer.js";

 export function timeTrialSummary(){
   endTime();
   let player;

   player = loadFromStorage(player);
   changeRules(player);
  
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
    startReverseTime();
  }, 11500);

  // This is for the try again button at the game screen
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
    startReverseTime();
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

  //This is when the user enters the message screen and want's to quit
  document.querySelector('.js-quit-message-button').addEventListener('click', () => {
    endTime();
       document.querySelector('.js-message-screen')
      .classList.add('js-animate-fade-out');
    
    
      // This allows the visibility portion to be seen again once a user beats a round.
        document.querySelector('.js-name-trial-screen')
        .classList.remove('js-animate-fade-out');
    
      setTimeout(() => {
        resetTime();
        document.querySelector('.js-message-screen')
        .classList.remove('visible');
            document.querySelector('.js-message-screen')
        .classList.remove('js-animate-fade-out');
        document.querySelector('.js-start-screen')
        .classList.remove('js-animate-fade-out');
        document.querySelector('.js-start-screen')
        .classList.add('visible');
      }, 500);
    

  });


  
 }