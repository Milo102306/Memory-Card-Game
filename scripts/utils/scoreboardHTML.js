 let lowestbound = 1;
 let highestBound = 10;

export function generateScoreHTML(score) {
let scoreHTML = ``; 
let playerCount = 1;


score.forEach((player) => {
  if(playerCount >= lowestbound && playerCount <= highestBound)
  {
    console.log(playerCount);
    scoreHTML+= 
      `
        <div class="score-entry">
          <span>${playerCount}. ${player.name}</span>
          <span>${player.time}s</span>
        </div>

      `;
  }
  playerCount++;

});

  document.querySelector('.js-scoreboard-list').innerHTML = scoreHTML;
};


export function nextPlayersHTML () {
  lowestbound+= 10;
  highestBound+= 10;
}

export function previousPlayersHTML() {
  if(lowestbound === 1){
    return console.log('This is the starting line');
  }
  lowestbound-= 10;
  highestBound-= 10;
}