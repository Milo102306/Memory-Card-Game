/*The reason why I seperated the different logic for the cards
is because they are not yet as modularized as compared to what I would truly want*/ 
import { checkEndGame } from "./endgameCheck.js";
import { appAudio } from "../../data/audioObject.js";
import { getSubstituteCard } from "../../data/cards.js";


export let firstCard;
export let secondCard;
export  let isLocked = false;

export function holdCard(chosenCard){
if(firstCard && secondCard) {
 return console.log('holding two cards')
}
if(!firstCard)
{
   firstCard = chosenCard;
   firstCard.cardAudio.play();
   firstCard.setFlip();
   console.log(firstCard);
}



else if(!secondCard){
   if(chosenCard === firstCard)
      return console.log('You pressed the same card');

   secondCard = chosenCard;
   secondCard.cardAudio.play();
   secondCard.setFlip()
   console.log(secondCard)
   processPair()

}

}


function processPair(){
   if(firstCard.cardNumber === secondCard.cardNumber){
      console.log('match');
      handleMatch();
   } 
   else
      unFlipCard();
}

function unFlipCard(){

   if(isLocked)
      return console.log('wait until it cools down');

   isLocked = true


   setTimeout(() => {
   appAudio.wrongGuess.play();
   document.querySelector(`.js-card-inner${firstCard.cardId}`).classList.remove('is-flipped');
   document.querySelector(`.js-card-inner${secondCard.cardId}`).classList.remove('is-flipped');
   firstCard.setFlip();
   secondCard.setFlip();
   firstCard = undefined
   secondCard = undefined
   isLocked = false;
   }, 900);


}

function handleMatch() {
   if(firstCard.cardNumber !== secondCard.cardNumber){
      return console.log('Not a match');
   }
   if(isLocked)
      return console.log('wait until it cools down');

   isLocked = true
   firstCard.setGuess();
   secondCard.setGuess();
   console.log(firstCard);
   console.log(secondCard);
   setTimeout(()=> {
      appAudio.fadeOut.volume = 0.5;
   appAudio.fadeOut.play()
   document.querySelector(`.js-card${firstCard.cardId}`).classList.add('is-first-guessed');
   document.querySelector(`.js-card${secondCard.cardId}`).classList.add('is-first-guessed');   
   document.querySelector(`.js-card${firstCard.cardId}`).innerHTML = getSubstituteCard(firstCard.frontImage);
   document.querySelector(`.js-card${secondCard.cardId}`).innerHTML = getSubstituteCard(secondCard.frontImage);
   firstCard = undefined;
   secondCard = undefined;
   isLocked = false;
   checkEndGame();
   }, 900);

}

 