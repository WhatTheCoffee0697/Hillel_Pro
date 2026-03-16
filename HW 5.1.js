function pow(x, y) {
  if (x <= 0 || y <= 0) {
    return "Числа мають бути більше 0";
  }
  let result = 1;

  for (let i = 0; i < y; i++) {
    result = result * x;
  }
  return result;
}

console.log(pow(3, 2)); 