import { loadFromStorage, player } from "./timeTrialStorage.js";

let newPlayer = loadFromStorage(player);

let timeId;
let playerTime = newPlayer.time + 1;
let actualTime = 0;
function playerTimer() {
  playerTime-= 1;
  actualTime+= 1;
  document.querySelector('.js-second').innerHTML = playerTime;
  if(playerTime <= 0){
    endTime();

//shibal  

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
      document.querySelector('.js-message-screen')
      .classList.add('visible');
    }, 500);
  
  }
}




export function startReverseTime() {
  timeId = setInterval(playerTimer, 1000)
}

export function endTime() {
  if(timeId){
      clearInterval(timeId);
  }
  else{
    console.log('No time errors yet!');
  }

}

export function resetTime() {
  newPlayer = loadFromStorage(player);
  playerTime = newPlayer.time + 1;
  actualTime = 0;
  document.querySelector('.js-second').innerHTML = '';
}
export function getTime() {
  return actualTime;
}
