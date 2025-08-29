import {randomNumber, shuffle} from '../utils/randomizer.js';

/* flatDeck is connected to the shuffle function it won't work if 
not intialized beforehand */
let flatDeck = [];

class Card {
frontImage;
cardNumber;
isGuessed;
isFlipped;
cardId;
cardAudio;
constructor(cardDetails) {
this.frontImage = cardDetails.frontImage;
this.cardNumber = cardDetails.cardNumber;
this.isGuessed = cardDetails.isGuessed;
this.isFlipped = cardDetails.isFlipped;
this.cardId = cardDetails.cardId;  
this.cardAudio = cardDetails.cardAudio;
};  


setGuess () {
  this.isGuessed = true;
}
setFlip () {
  if(this.isFlipped === false){
    this.isFlipped = true;
  }
  else
    this.isFlipped = false;

}

};

// possible values for a card class is the image only
 
  export let card = [
  '1_ace_of_clubs.svg',
  '1_ace_of_diamonds.svg',
  '1_ace_of_hearts.svg',
  '1_ace_of_spades.svg',
  '2_of_clubs.svg',
  '2_of_diamonds.svg',
  '2_of_hearts.svg',
  '2_of_spades.svg',
  '3_of_clubs.svg',
  '3_of_diamonds.svg',
  '3_of_hearts.svg',
  '3_of_spades.svg',
  '4_of_clubs.svg',
  '4_of_diamonds.svg',
  '4_of_hearts.svg',
  '4_of_spades.svg',
  '5_of_clubs.svg',
  '5_of_diamonds.svg',
  '5_of_hearts.svg',
  '5_of_spades.svg',
  '6_of_clubs.svg',
  '6_of_diamonds.svg',
  '6_of_hearts.svg',
  '6_of_spades.svg',
  '7_of_clubs.svg',
  '7_of_diamonds.svg',
  '7_of_hearts.svg',
  '7_of_spades.svg',
  '8_of_clubs.svg',
  '8_of_diamonds.svg',
  '8_of_hearts.svg',
  '8_of_spades.svg',
  '9_of_clubs.svg',
  '9_of_diamonds.svg',
  '9_of_hearts.svg',
  '9_of_spades.svg',
  '10_of_clubs.svg',
  '10_of_diamonds.svg',
  '10_of_hearts.svg',
  '10_of_spades.svg',
  '11_jack_of_clubs.svg',
  '11_jack_of_diamonds.svg',
  '11_jack_of_hearts.svg',
  '11_jack_of_spades.svg',
  '12_queen_of_clubs.svg',
  '12_queen_of_diamonds.svg',
  '12_queen_of_hearts.svg',
  '12_queen_of_spades.svg',
  '13_king_of_clubs.svg',
  '13_king_of_diamonds.svg',
  '13_king_of_hearts.svg',
  '13_king_of_spades.svg'
 ];

 export function  getSubstituteCard(cardImage) {
  return `<div class="card-inner js-card-inner is-flipped">
            <div class="card-face card-front ">
                <img src="card-image/${cardImage}" alt="Replaced card" class="card-image">
            </div>
            <div class="card-face card-back">
                <img src="card-image/cardback/Card_back_01.svg" alt="Card Back" class="card-image">
            </div>
        </div>`
 }

  function getCardDetails () {
    
    twentyCards()
    shuffle(flatDeck);
    const cardNumber = getValue();
    let protoDeck = [];
    for(let i = 0; i < flatDeck.length; i++ )
      {
        const card = {
          frontImage: flatDeck[i],
          cardNumber: cardNumber[i],
          isGuessed: false,
          isFlipped: false,
          cardId: i + 1,
          cardAudio: new Audio('../../audio/flip-one-card-real.mp3')
        };
        protoDeck.push(card)
      }
      return protoDeck;
  }


 // most important  function. Have to do this to get another batch of cards
  export let gameDeck;
  
  export function createDeck () {
      gameDeck = getCardDetails();
  gameDeck = gameDeck.map((cardDetails) => {
    return new Card (cardDetails);
  });
  }



export function twentyCards() {
  let pairedCards = pairingCards(card);
      for(let i = 0; i < 6; i ++){
         pairedCards.pop();
       }
    flatDeck = pairedCards;
  
}

 
function pairingCards (insertedDeck) {
  let lowestBound = 0;
  let highestBound = 3;
  let pairedCards = [];
  for(let i = 0; i < 13; i++){
    pairedCards.push(pickTwoCards(insertedDeck, lowestBound, highestBound));
        // this is error control
    if(highestBound > 52)
      console.error(`the calculations for the lowestBound and highestBound went wrong... 
    this is the highestBound: ${highestBound}`);
    
    
    lowestBound+= 4;
    highestBound+= 4;
    
  }
  return pairedCards.flat();
}


/* What I learned from doing the recursive function is alot I practiced the skill of error checking as well as
// understanding what the return value do to the recursive function. What I can think of this is because we will\
// return a value if there is no return keyword in the function then effectively the value is lost.
// If you are confused just think that the return value will come back to the line you left it at after
the second recursive function returned the value to the original function.
*/
function pickTwoCards(usedDeck, minimum, maximum ) {
  let cards = [];
  for(let i = 0; i < 2; i++){
    cards.push(usedDeck[randomNumber(minimum, maximum)]);
  }
  if(cards[0] === cards[1])
    return pickTwoCards(usedDeck, minimum, maximum)

  else
    return cards;

}
 

/* This function wil get the value of the card from the deck. 
 This is still not a number though it is a string value */

function getValue() {
  let number = [];
  number = Array.from(flatDeck);
  for(let i = 0; i < number.length; i++){ 
    let replacement =  (number[i].split('_'));
    number[i] = replacement[0];
  }
  console.log(number);
    return number;
}  

 