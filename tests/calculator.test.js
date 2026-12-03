const { test } = require('node:test');
const assert = require('node:assert');
 
const { add, multiply, divide } = require('../src/calculator');
 
test('Addition should return the sum', () => {
    assert.strictEqual(add(10, 5), 15);
});
 
test('Multiplication should return the product', () => {
    assert.strictEqual(multiply(10, 5), 50);
});
 
test('Division should return the quotient', () => {
    assert.strictEqual(divide(10, 2), 5);
});
 
test('Division by zero should throw an error', () => {
    assert.throws(() => divide(10, 0), /zero/i);
});