export function flipAllCards() {

  document.querySelectorAll('.card-inner').forEach((cards) => {

    cards.classList.add('is-flipped');



  });
}

export function unflipAllCards() {

  document.querySelectorAll('.card-inner').forEach((cards) => {

    cards.classList.remove('is-flipped');



  });
}