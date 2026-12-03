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

module.exports = {
  add, subtract, multiply, divide
}
