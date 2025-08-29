
export let player = loadFromStorage();

export function saveToStorage (timeTrial) {
  localStorage.setItem('timeTrial', JSON.stringify(timeTrial))
}

export function loadFromStorage (player) {
  player = JSON.parse(localStorage.getItem('timeTrial')) || {
    name: "Ramuuuuu",
    time: 120
  };

return player;
  
}


 