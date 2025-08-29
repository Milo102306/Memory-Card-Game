export function saveToStorage (score) {
  localStorage.setItem('score', JSON.stringify(score))
}

export function loadFromStorage (score) {
  score = JSON.parse(localStorage.getItem('score')) || [];

return score;
  
}


 