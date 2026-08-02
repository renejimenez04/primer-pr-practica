const test = require('node:test');
const assert = require('node:assert/strict');
const { celsiusToFahrenheit, fahrenheitToCelsius } = require('../src/convert');

test('celsiusToFahrenheit converts 0C to 32F', () => {
  assert.equal(celsiusToFahrenheit(0), 32);
});

test('celsiusToFahrenheit converts 100C to 212F', () => {
  assert.equal(celsiusToFahrenheit(100), 212);
});

test('fahrenheitToCelsius converts 32F to 0C', () => {
  assert.equal(fahrenheitToCelsius(32), 0);
});

test('fahrenheitToCelsius converts 212F to 100C', () => {
  assert.equal(fahrenheitToCelsius(212), 100);
});
