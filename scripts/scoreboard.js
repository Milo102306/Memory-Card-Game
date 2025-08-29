import { formatPlayerTime, time } from "./data/time.js";
import { saveToStorage, loadFromStorage } from "./utils/localStorage.js";
import { removePlayer, removePlayerTime } from "./utils/removePlayer.js";
import { resetTime } from "./utils/resetTime.js";
import { generateScoreHTML, nextPlayersHTML, previousPlayersHTML } from "./utils/scoreboardHTML.js";


export function renderScoreboardSummary(){
  let score = [];

  score = loadFromStorage();
    

  document.querySelector('.js-name-regular-input').addEventListener('keydown', (event) => {

    if (event.key === 'Enter') {
      let player = {
        name: '',
        time: 0 
      };

      player.name = event.target.value;
      player.time = formatPlayerTime(player.time, time);
      
      score.push(player);
      score.sort((a, b) => a.time - b.time);
      console.log(score);

      // Uncomment this and name yourself Rizz to test cases.
      // score = removePlayer(score, 'burat');
      // score = removePlayerTime(score, 7);
      saveToStorage(score);

      event.target.value = '';
      resetTime();

      document.querySelector('.js-name-regular-screen')
      .classList.add('js-animate-fade-out');
      generateScoreHTML(score);
      setTimeout(() => {
        document.querySelector('.js-name-regular-screen')
      .classList.remove('visible');
      document.querySelector('.js-scoreboard-screen')
      .classList.add('visible');
      console.log(player.name);
      console.log(player.time);
      }, 1000)
      
    }
    
  });

  document.querySelector('.js-back-button').addEventListener('click', () => {
    previousPlayersHTML();
    generateScoreHTML(score);
  });

  document.querySelector('.js-next-button').addEventListener('click', () => {
    nextPlayersHTML();
    generateScoreHTML(score);
  });

}
