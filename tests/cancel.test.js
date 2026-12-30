import assert from 'node:assert/strict';
import {test} from 'node:test';
import {startTestServer} from './support/app-server.js';

function scenario(name, run) {
  test(name, async t => {
    const app = await startTestServer({NODE_ENV: 'test', TEST_NOW: '2026-01-05T09:00:00'});
    t.after(() => app.stop());
    const book = (startTime = '09:01') => app.book({date: '2026-01-05', startTime});
    async function cancelAt(time, expected) {
      assert.equal((await book(time)).status, 201);
      const target = (await app.listBookings()).find(b => b.title === 'Họp thử');
      assert.ok(target);
      const res = await app.api('/api/bookings/' + target.id + '/cancel', 'PATCH', {scope: 'single'});
      assert.equal(res.status, expected);
      const saved = (await app.listBookings()).find(b => b.id === target.id);
      assert.equal(saved.status, expected === 200 ? 'cancelled' : 'booked');
    }
    await run({book, cancelAt});
  });
}

scenario('S1: đặt lịch sắp tới', async ({book}) => assert.equal((await book()).status, 201));
scenario('S2: còn một phút thì hủy được', ({cancelAt}) => cancelAt('09:01', 200));
scenario('S3: đặt lại sau khi hủy', async ({book, cancelAt}) => {
  await cancelAt('09:01', 200);
  assert.equal((await book()).status, 201);
});
scenario('S4: đã bắt đầu một phút', ({cancelAt}) => cancelAt('08:59', 409));
scenario('S5: đúng phút bắt đầu', ({cancelAt}) => cancelAt('09:00', 409));
