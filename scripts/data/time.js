export let time = {
  seconds: -1,
  minute: 0,
  hour: 0
};



export function formatPlayerTime (playerTime, time) {

playerTime = time.seconds
time.minutes+= (time.hours  * 60)
playerTime+= (time.minute * 60)

return playerTime;
 
}
 
