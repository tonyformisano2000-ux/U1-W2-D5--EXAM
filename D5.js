/*
REGOLE
- Tutte le risposte devono essere scritte in JavaScript
- Puoi usare Google / StackOverflow ma solo quanto ritieni di aver bisogno di qualcosa che non è stato spiegato a lezione
- Puoi testare il tuo codice in un file separato, o de-commentando un esercizio alla volta
- Per visualizzare l'output, lancia il file HTML a cui è collegato e apri la console dagli strumenti di sviluppo del browser. 
- Utilizza dei console.log() per testare le tue variabili e/o i risultati delle espressioni che stai creando.
*/

/* ESERCIZIO 1
    Dato il seguente array, scrivi del codice per stampare ogni elemento dell'array in console.
*/
const pets = ["dog", "cat", "hamster", "redfish"];
console.log("ES1: ", pets);
/* ESERCIZIO 2
    Scrivi del codice per ordinare alfabeticamente gli elementi dell'array "pets".
*/
pets.sort();
console.log("ES2:", pets);

/* ESERCIZIO 3
    Scrivi del codice per stampare nuovamente in console gli elementi dell'array "pets", questa volta in ordine invertito.
*/
pets.reverse();
console.log("ES3:", pets);
/* ESERCIZIO 4
    Scrivi del codice per spostare il primo elemento dall'array "pets" in ultima posizione.
*/
let task4 = pets.shift();
pets.push(task4);
console.log("ES4: ", pets);

/* ESERCIZIO 5
    Dato il seguente array di oggetti, scrivi del codice per aggiungere ad ognuno di essi una proprietà "licensePlate" con valore a tua scelta.
*/
const cars = [
  {
    brand: "Ford",
    model: "Fiesta",
    color: "red",
    trims: ["titanium", "st", "active"],
  },
  {
    brand: "Peugeot",
    model: "208",
    color: "blue",
    trims: ["allure", "GT"],
  },
  {
    brand: "Volkswagen",
    model: "Polo",
    color: "black",
    trims: ["life", "style", "r-line"],
  },
];

for (i = 0; i < cars.length; i++) {
  cars[i].licensePlate = "FR531LE";
}
console.log("ES5: ", cars);
/* ESERCIZIO 6
    Scrivi del codice per aggiungere un nuovo oggetto in ultima posizione nell'array "cars", rispettando la struttura degli altri elementi.
    Successivamente, rimuovi l'ultimo elemento della proprietà "trims" da ogni auto.
*/
cars.push({
  brand: "Lamborghini",
  model: "Aventador",
  color: "black",
  trims: ["sport", "style", "s-line"],
});
console.log("ES6.1: ", cars);
for (i = 0; i < cars.length; i++) {
  cars[i].trims.pop();
}
console.log("ES6.2: ", cars);
/* ESERCIZIO 7
    Scrivi del codice per salvare il primo elemento della proprietà "trims" di ogni auto nel nuovo array "justTrims", sotto definito.
*/

const justTrims = [];
for (i = 0; i < cars.length; i++) {
  justTrims.push(cars[i].trims[1]);
}
console.log("ES7: ", justTrims);
/* ESERCIZIO 8
    Cicla l'array "cars" e costruisci un if/else statament per mostrare due diversi messaggi in console. Se la prima lettera della proprietà
    "color" ha valore "b", mostra in console "Fizz". Altrimenti, mostra in console "Buzz".
*/
for (i = 0; i < cars.length; i++) {
  if (cars[i].color.startsWith("b")) {
    console.log("ES8: ", "Fizz!");
  } else {
    console.log("ES8: ", "Buzz");
  }
}

/* ESERCIZIO 9
    Utilizza un ciclo while per stampare in console i valori del seguente array numerico fino al raggiungimento del numero 32.
*/
const numericArray = [
  6, 90, 45, 75, 84, 98, 35, 74, 31, 2, 8, 23, 100, 32, 66, 313, 321, 105,
];
let x;
let y = 0;
while (x != 32) {
  x = numericArray[y];
  console.log("ES9: ", x);
  y++;
}
/* ESERCIZIO 10
    Partendo dall'array fornito e utilizzando un costrutto switch, genera un nuovo array composto dalle posizioni di ogni carattere all'interno
    dell'alfabeto italiano.
    es. [f, b, e] --> [6, 2, 5]
*/
const charactersArray = ["g", "n", "u", "z", "d"];
let lettera = [];
for (i = 0; i < charactersArray.length; i++) {
  switch (charactersArray[i]) {
    case "a":
      lettera.push(1);
      break;
    case "b":
      lettera.push(2);
      break;
    case "c":
      lettera.push(3);
      break;
    case "d":
      lettera.push(4);
      break;
    case "e":
      lettera.push(5);
      break;
    case "f":
      lettera.push(6);
      break;
    case "g":
      lettera.push(7);
      break;
    case "h":
      lettera.push(8);
      break;
    case "i":
      lettera.push(9);
      break;
    case "l":
      lettera.push(10);
      break;
    case "m":
      lettera.push(11);
      break;
    case "n":
      lettera.push(12);
      break;
    case "o":
      lettera.push(13);
      break;
    case "p":
      lettera.push(14);
      break;
    case "q":
      lettera.push(15);
      break;
    case "r":
      lettera.push(16);
      break;
    case "s":
      lettera.push(17);
      break;
    case "t":
      lettera.push(18);
      break;
    case "u":
      lettera.push(19);
      break;
    case "v":
      lettera.push(20);
      break;
    case "z":
      lettera.push(21);
      break;
  }
}
console.log("ES10: ", lettera);
