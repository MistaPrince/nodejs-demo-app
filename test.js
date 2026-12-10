const { test } = require('node:test');
const assert = require('node:assert');
const { getMessage } = require('./server');

test('application returns the correct message', () => {
  assert.strictEqual(
    getMessage(),
    'Hello from Node.js! Welcome to my DevOps CI/CD project.'
  );
});
