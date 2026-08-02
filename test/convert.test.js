const test = require('node:test');
const assert = require('node:assert/strict');
const { celsiusToFahrenheit } = require('../src/convert');

test('celsiusToFahrenheit converts 0C to 32F', () => {
  assert.equal(celsiusToFahrenheit(0), 32);
});

test('celsiusToFahrenheit converts 100C to 212F', () => {
  assert.equal(celsiusToFahrenheit(100), 212);
});
