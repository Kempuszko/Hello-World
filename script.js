console.log("Hello World!");

//algorytm Euklidesa
let zmiennaA, zmiennaB;
const NWD = (a, b) => {
  zmiennaA = a;
  zmiennaB = b;
  while (zmiennaB != 0) {
    let tempA = zmiennaA;
    zmiennaA = zmiennaB;
    zmiennaB = tempA % zmiennaB;
  }
  return zmiennaA;
};

console.log(NWD(48, 18));
console.log(NWD(100, 25));
console.log(NWD(17, 19));

//Sortowanie babelkowe

function sortowanieBabelkowe(arr) {
  const arrS = arr.slice();
  for (let i = 0; i < arrS.length - 1; i++) {
    for (let y = 0; y < arrS.length - 1 - i; y++) {
      if (arrS[y] > arrS[y + 1]) {
        let temp = arrS[y];
        arrS[y] = arrS[y + 1];
        arrS[y + 1] = temp;
      }
    }
  }
  return arrS;
}

console.log(sortowanieBabelkowe([64, 34, 25, 12, 22, 11, 90]));

// Najwieksza liczba w tablicy

const array = [4, 6, 2, 1, 3];

const maksimum = array.sort((a, b) => b - a).at(0);
console.log(maksimum);
