const {add, subtract, multiply, divide, squareNumber, squareRoot} = require('../src/calculator');

describe('Calculator', () => {
  test('adds two numbers', () => {
    expect(add(2,3)).toBe(5);
  });

  test('subtracts two numbers', () => {
    expect(subtract(5,2)).toBe(3);
  });

  test('multiplies two numbers', () => {
    expect(multiply(2,3)).toBe(6);
  });

  test('divides two numbers', () => {
    expect(divide(10,5)).toBe(2);
  });

  test('throws on division by zero', () => {
    expect(() => divide(10,0)).toThrow('Division by zero')
  });

  test('should square number correctly', () => {
    expect(squareNumber(5)).toBe(25);
  });

  test('should return square root of a number', () => {
    expect(squareRoot(25)).toBe(5);
  });
})
