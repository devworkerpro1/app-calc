function add(x,y) {
  return x + y;
};

function subtract(x,y) {
  return x - y;
};

function multiply(x,y) {
  return x * y;
}

function divide(x,y) {
  if (x === 0) {
    throw new Error('Divisioon by zero');
  }
  return a / b
}

function squareNumber(x) {
  return x * x;
}

function squareRoot(x) {
  return Math.sqrt(x);
}

module.exports = {
  add, subtract, multiply, divide, squareNumber, squareRoot
}
