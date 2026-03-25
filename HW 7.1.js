var services = {
  "стрижка": "60 грн",
  "гоління": "80 грн",
  "Миття голови": "100 грн"
};
services['Розбити скло'] = "200 грн";

function price() {
  var total = 0;
  for (var key in services) {
    total += parseInt(services[key]);
  }
  return total + " грн";
}

function minPrice() {
  var min = Infinity;
  for (var key in services) {
    var p = parseInt(services[key]);
    if (p < min) {
      min = p;
    }
  }
  return min + " грн";
}

function maxPrice() {
  var max = 0;
  for (var key in services) {
    var p = parseInt(services[key]);
    if (p > max) {
      max = p;
    }
  }
  return max + " грн";
}

console.log("Загальна вартість:", price());   
console.log("Мінімальна ціна:", minPrice());  
console.log("Максимальна ціна:", maxPrice()); 