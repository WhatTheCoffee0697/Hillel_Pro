// https://regex101.com - гарний сайт для читання і створення регулярних виразів, користувалась ним

const brands = "Volkswagen Volvo Lexus Nissan Subaru Renault Peugeot Citroen Mercedes Benz Ford Honda Jeep Mini Suzuki Infiniti";

const regex = /\b[^aA\s]{6,}\b/g;

let matches = brands.match(regex);

if (matches) {
  console.log("Suited:");
  for (let i = 0; i < matches.length; i++) {
    console.log(" " + matches[i]);
  }
} else {
  console.log("Nothing matched");
}