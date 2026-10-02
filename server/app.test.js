import assert from 'node:assert/strict';
import test from 'node:test';
import request from 'supertest';
import app from './app.js';

test('health endpoint returns the standard success shape', async () => {
  const response = await request(app).get('/api/health');

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { success: true, message: 'Portfolio Builder API is healthy' });
});

test('private profile route rejects missing credentials', async () => {
  const response = await request(app).put('/api/profile').send({ bio: 'attempt' });

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
  assert.match(response.body.message, /token is required/i);
});

test('unknown routes return the standard error shape', async () => {
  const response = await request(app).get('/api/does-not-exist');

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
  assert.match(response.body.message, /route not found/i);
});
