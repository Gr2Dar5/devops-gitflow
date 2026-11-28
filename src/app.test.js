const request = require('supertest'); 
const app = require('./app'); 
describe('App tests', () => { 
  test('GET / returns 200', async () => { 
    const res = await request(app).get('/'); 
    expect(res.statusCode).toBe(200); 
  }); 
  test('GET / returns "Hello CI"', async () => { 
    const res = await request(app).get('/'); 
    expect(res.text).toBe('Hello CI'); 
  }); 
}); 
