import { appAudio } from "../../data/audioObject.js";
import { gameDeck } from "../../data/cards.js";
import { endTime } from "./reverseTimer.js";

export function checkEndGame() {
  let isEnd = false;
  for(let i = 0; i < gameDeck.length; i++){
    if(!gameDeck[i].isGuessed){
      console.log('Game has not ended');
      break;
    }
    else if(i === gameDeck.length - 1 && gameDeck[i].isGuessed){
      console.log(gameDeck);
      isEnd = true;
    }
  }
  
  if(isEnd){
    endTime()
    setTimeout(() => {
      
      appAudio.winner.play();
      document.querySelector('.js-game-screen')
      .classList.remove('visible');
      document.querySelector('.js-name-trial-screen')
      .classList.add('visible');
    }, 1000);
  }

}
