/**
 * Pure checks for contact-form response handling.
 * Uses mocked responses only. Does not call the live Apps Script endpoint.
 */
import assert from 'node:assert/strict';
import {
  FORM_NETWORK_ERROR_MESSAGE,
  FORM_SEND_ERROR_MESSAGE,
  interpretFormResponse,
} from '../src/lib/interpretFormResponse.js';

function jsonResponse(body, { ok = true } = {}) {
  return {
    ok,
    async json() {
      if (typeof body === 'string') {
        return JSON.parse(body);
      }
      return body;
    },
  };
}

let failed = 0;

async function check(name, fn) {
  try {
    await fn();
    console.log(`ok  ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL ${name}`);
    console.error(error);
  }
}

await check('ok:true -> success', async () => {
  const result = await interpretFormResponse(
    jsonResponse({ ok: true, message: 'Submission successfully recorded.' })
  );
  assert.equal(result.status, 'success');
});

await check('{ok:false} -> error', async () => {
  const result = await interpretFormResponse(
    jsonResponse({ ok: false, error: 'Missing required fields' })
  );
  assert.equal(result.status, 'error');
  assert.equal(result.message, FORM_SEND_ERROR_MESSAGE);
});

await check('non-JSON -> error', async () => {
  const result = await interpretFormResponse(jsonResponse('<html>not json</html>'));
  assert.equal(result.status, 'error');
  assert.equal(result.message, FORM_SEND_ERROR_MESSAGE);
});

await check('thrown -> error', async () => {
  const result = await interpretFormResponse(Promise.reject(new TypeError('Failed to fetch')));
  assert.equal(result.status, 'error');
  assert.equal(result.message, FORM_NETWORK_ERROR_MESSAGE);
});

await check('HTTP not ok -> error', async () => {
  const result = await interpretFormResponse(
    jsonResponse({ ok: true }, { ok: false })
  );
  assert.equal(result.status, 'error');
  assert.equal(result.message, FORM_SEND_ERROR_MESSAGE);
});

await check('ok string is not success', async () => {
  const result = await interpretFormResponse(jsonResponse({ ok: 'true' }));
  assert.equal(result.status, 'error');
});

if (failed > 0) {
  console.error(`${failed} check(s) failed`);
  process.exit(1);
}

console.log('all form response checks passed');
