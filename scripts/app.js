import {regularGameSummary} from './regularGame.js';
import { renderScoreboardSummary } from './scoreboard.js';
import { timeTrialSummary } from './timeTrial.js';
import { trialRenderScoreboardSummary } from './utils/Time Trial/trialScoreboard.js';

let gameMode  = false;
document.querySelector('.js-start-button').addEventListener('click',() => {
  if(!gameMode){
      gameMode = true;
      regularGameSummary();
      renderScoreboardSummary();
      setTimeout(() => {
        gameMode = false;
      }, 5000)
  }

});

document.querySelector('.js-time-trial-button').addEventListener('click', () => {
  if(!gameMode){
      gameMode = true; 
        timeTrialSummary();
        trialRenderScoreboardSummary();
      setTimeout(() => {
        gameMode = false;
      }, 5000)
  }

});
