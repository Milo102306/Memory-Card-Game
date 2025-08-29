
export function randomNumber(minimum, maximum) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}


export function shuffle(array) {
let i = array.length;
let j;
let temp;

while (--i > 0) {
    j = Math.floor(Math.random() * (i + 1));

    temp = array[j];
    array[j] = array[i];
    array[i] = temp;
}
}


