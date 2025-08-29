import { time } from "../data/time.js";

export function resetTime () {
  document.querySelector('.js-second').innerHTML = '00';
  document.querySelector('.js-minute').innerHTML = '';
  document.querySelector('.js-hour').innerHTML = '';
  time.seconds = -1;
  time.minute = 0;
  time.hour = 0;
}


