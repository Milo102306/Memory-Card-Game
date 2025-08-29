
export function changeRules(player) {
  document.querySelector('.js-rules-container').innerHTML =
  `
    <h1 class="rules-header">RULES</h1>
            <br>
            <br>
            <p class="rules-paragraph">Beat ${player.name}'s time at ${player.time}s. Goodluck and play well!!!</p>
                <br>
                <br>
  
  `
}
