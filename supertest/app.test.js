const request = require('supertest');
const app = require('./app');

test('GET / should return Hello World!', async () => {
  const response = await request(app).get('/hello');
  expect(response.status).toBe(200);
  expect(response.body).toEqual({ message: 'Hello World!' });
});