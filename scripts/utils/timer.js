//This is the logic for the timer they each carry their own span so it's okay 
// to change their own value by itself without breaking the structure

import { time } from "../data/time.js";

export function timer() {
  
  // seconds logic
  time.seconds+= 1;
  if (time.seconds > 9) { 
  document.querySelector('.js-second').innerHTML = time.seconds;
  }
  else {
      document.querySelector('.js-second').innerHTML = `0${time.seconds}`;
  }

  //minute logic
  if(time.seconds === 60 ) {
    time.seconds = 0;
    document.querySelector('.js-second').innerHTML = time.seconds;
    time.minute+= 1;
    
  }
  if (time.minute > 0){
    document.querySelector('.js-minute').innerHTML = `${time.minute}:`;
  }


  //hour logic
  if (time.minute === 60) {
    time.minute = 0;
    document.querySelector('.js-minute').innerHTML = `${time.minute}:`;
    time.hour+= 1
    document.querySelector('.js-hour').innerHTML = `${time.hour}:`;
  }

  if (time.minute === 0 && time.hour >= 1 ) {
    document.querySelector('.js-minute').innerHTML = '00:';
  }

  else if (time.minute >= 1 && time.minute < 10 && time.hour >=1){
    document.querySelector('.js-minute').innerHTML = `0${time.minute}:`;
  }


 
    
}

let timeId;

export function startTime() {
  timeId = setInterval(timer, 1000)
}

export function endTime() {
  clearInterval(timeId);
}
 



