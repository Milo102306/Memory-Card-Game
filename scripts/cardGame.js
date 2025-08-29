import { holdCard, isLocked } from "./utils/flipLogic.js";


export function renderCardSummary (deck) {
  deckHTML(deck);
  addflipCard(deck) 
}
 

function deckHTML(insertedDeck){
     let deckHTML = ``;
     insertedDeck.forEach((card) => {
        deckHTML+= `
            <div class="card js-card${card.cardId}">
        <div class="card-inner js-card-inner${card.cardId}">
            <div class="card-face card-front ">
                <img src="card-image/${card.frontImage} " alt="${card.frontImage} card" class="card-image">
            </div>
            <div class="card-face card-back">
                <img src="card-image/cardback/Card_back_01.svg" alt="Card Back" class="card-image">
            </div>
        </div>
    </div>`
     });
    
    document.querySelector('.js-game-board').innerHTML = deckHTML;
} 

 
 function addflipCard(insertedDeck){

  insertedDeck.forEach((card) => {
        document.querySelector(`.js-card-inner${card.cardId}`)
        .addEventListener('click', () => {
          if(!isLocked){
            document.querySelector(`.js-card-inner${card.cardId}`)
          .classList.add('is-flipped');
          }
          holdCard(card);
          console.log('tapped');          
        });

  });  
}

