import { loadFromStorage, saveToStorage } from "./timeTrialStorage.js";
import { getTime, resetTime } from "./reverseTimer.js";
import { congratUser } from "./congratsTrial.js";

export function trialRenderScoreboardSummary(){
  let player;

  player = loadFromStorage();

    

  document.querySelector('.js-name-trial-input').addEventListener('keydown', (event) => {

    
    if (event.key === 'Enter') {
      let newPlayer = {
        name: '',
        time: 0 
      };

      newPlayer.name = event.target.value;
      newPlayer.time = getTime();
      player = newPlayer

      
      saveToStorage(player);
      console.log(player.time);
      event.target.value = '';
      resetTime();
      console.log(player.time);
      document.querySelector('.js-name-trial-screen')
      .classList.add('js-animate-fade-out');
      setTimeout(() => {
        document.querySelector('.js-name-trial-screen')
      .classList.remove('visible');
        congratUser();
       document.querySelector('.js-message-screen')
       .classList.add('visible');
       player = loadFromStorage()
      }, 1000)
      
    }
    
  });

 
}
