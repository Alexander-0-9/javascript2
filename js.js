//let mittAlder = Number(prompt("hvor gammel er du?"))

//if (mittAlder <0 || mittAlder > 130) {
// alert ("skriv et gyldig tall")
//} else if ( mittAlder <13 ) {
// alert ("du er et barn")
//} else if (mittAlder < 19) {
// alert ("du er tenåring")
//} else if (mittAlder < 64) {

//}

let tall = Number(prompt("Skriv inn et tall:"));

if (tall % 2 === 0) {
  console.log("Tallet er et partall");
} else {
  console.log("Tallet er et oddetall");
}



let riktigBrukernavn = "admin";
let riktigPassord = "1234";

let brukernavn = prompt("Brukernavn:");
let passord = prompt("Passord:");

if (brukernavn === riktigBrukernavn && passord === riktigPassord) {
  console.log("Innlogging vellykket!");
} else {
  console.log("Feil brukernavn eller passord");
}

let måned = Number(prompt("Skriv inn måned (1–12):"));

if (måned === 12 || måned === 1 || måned === 2) {
  console.log("Vinter");
} else if (måned >= 3 && måned <= 5) {
  console.log("Vår");
} else if (måned >= 6 && måned <= 8) {
  console.log("Sommer");
} else if (måned >= 9 && måned <= 11) {
  console.log("Høst");
} else {
  console.log("Ugyldig måned");
}

let vekt = Number(prompt("Skriv inn vekt i kg:"));
let høyde = Number(prompt("Skriv inn høyde i meter:"));

let bmi = vekt / (høyde * høyde);
console.log("BMI:", bmi.toFixed(2));

if (bmi < 18.5) {
  console.log("Undervekt");
} else if (bmi < 25) {
  console.log("Normalvekt");
} else if (bmi < 30) {
  console.log("Overvekt");
} else {
  console.log("Fedme");
}

let alder = Number(prompt("Skriv inn alderen din:"));
let pris;

if (alder < 13) {
  pris = 50;
} else if (alder <= 25) {
  pris = 80; // student
} else if (alder < 65) {
  pris = 120; // voksen
} else {
  pris = 70; // pensjonist
}

console.log("Billettpris:", pris, "kr");  