import request from 'supertest';
import app from '../app.js';

describe('POST /user/search', () => {
  it('should return matching users', async () => {
    const response = await request(app)
      .post('/user/search')
      .send({ forename: 'Roy' })
      .set('Content-Type', 'application/json');

    expect(response.statusCode).toBe(200);
    expect(response.body[0].forename).toBe('Roy');
  });

  it('should return 404 if user not found', async () => {
    const response = await request(app)
      .post('/user/search')
      .send({ forename: 'Nonexistent' })
      .set('Content-Type', 'application/json');

    expect(response.statusCode).toBe(404);
  });

  it('should return 415 if not JSON', async () => {
    const response = await request(app)
      .post('/user/search')
      .set('Content-Type', 'text/plain')
      .send('forename=Roy');

    expect(response.statusCode).toBe(415);
  });
});