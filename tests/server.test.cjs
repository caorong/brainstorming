'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const {
  computeAcceptKey,
  encodeFrame,
  decodeFrame,
  browserLauncherForPlatform,
  OPCODES,
  MAX_FRAME_PAYLOAD_BYTES
} = require('../scripts/server.cjs');
const {
  nextReconnectDelay,
  MIN_RECONNECT_MS,
  MAX_RECONNECT_MS,
  TOMBSTONE_AFTER_MS
} = require('../scripts/helper.js');

function maskedClientFrame(opcode, payload, mask = Buffer.from([0x37, 0xfa, 0x21, 0x3d])) {
  const body = Buffer.isBuffer(payload) ? payload : Buffer.from(payload);
  let header;

  if (body.length < 126) {
    header = Buffer.alloc(2);
    header[0] = 0x80 | opcode;
    header[1] = 0x80 | body.length;
  } else if (body.length < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x80 | opcode;
    header[1] = 0x80 | 126;
    header.writeUInt16BE(body.length, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x80 | opcode;
    header[1] = 0x80 | 127;
    header.writeBigUInt64BE(BigInt(body.length), 2);
  }

  const masked = Buffer.alloc(body.length);
  for (let i = 0; i < body.length; i += 1) {
    masked[i] = body[i] ^ mask[i % 4];
  }
  return Buffer.concat([header, mask, masked]);
}

test('computes the RFC 6455 WebSocket accept key', () => {
  assert.equal(
    computeAcceptKey('dGhlIHNhbXBsZSBub25jZQ=='),
    's3pPLMBiTxaQ9kYGzzhZRbK+xOo='
  );
});

test('decodes masked client frames with short and extended lengths', () => {
  for (const size of [5, 126, 65536]) {
    const payload = Buffer.alloc(size, 0x61);
    const decoded = decodeFrame(maskedClientFrame(OPCODES.TEXT, payload));
    assert.equal(decoded.opcode, OPCODES.TEXT);
    assert.deepEqual(decoded.payload, payload);
    assert.ok(decoded.bytesConsumed > payload.length);
  }
});

test('waits for a complete client frame', () => {
  const frame = maskedClientFrame(OPCODES.TEXT, 'hello');
  assert.equal(decodeFrame(frame.subarray(0, frame.length - 1)), null);
});

test('rejects unmasked client frames and oversized payload declarations', () => {
  assert.throws(() => decodeFrame(encodeFrame(OPCODES.TEXT, Buffer.from('hello'))), /masked/);

  const frame = Buffer.alloc(14);
  frame[0] = 0x80 | OPCODES.TEXT;
  frame[1] = 0x80 | 127;
  frame.writeBigUInt64BE(BigInt(MAX_FRAME_PAYLOAD_BYTES + 1), 2);
  assert.throws(() => decodeFrame(frame), /exceeds maximum/);
});

test('encodes server frames using the expected payload length form', () => {
  const short = encodeFrame(OPCODES.TEXT, Buffer.alloc(5));
  assert.equal(short[1], 5);

  const medium = encodeFrame(OPCODES.TEXT, Buffer.alloc(126));
  assert.equal(medium[1], 126);
  assert.equal(medium.readUInt16BE(2), 126);

  const large = encodeFrame(OPCODES.TEXT, Buffer.alloc(65536));
  assert.equal(large[1], 127);
  assert.equal(large.readBigUInt64BE(2), 65536n);
});

test('selects safe browser launchers by platform', () => {
  assert.deepEqual(
    browserLauncherForPlatform('http://localhost:1234/?key=x', { platform: 'darwin', osRelease: '', env: {} }),
    { bin: 'open', args: ['http://localhost:1234/?key=x'] }
  );
  assert.deepEqual(
    browserLauncherForPlatform('http://localhost:1234/?key=x', { platform: 'win32', osRelease: '', env: {} }),
    { bin: 'rundll32.exe', args: ['url.dll,FileProtocolHandler', 'http://localhost:1234/?key=x'] }
  );
  assert.deepEqual(
    browserLauncherForPlatform('http://localhost:1234/?key=x', { platform: 'linux', osRelease: 'microsoft-standard-WSL2', env: {} }),
    { bin: 'rundll32.exe', args: ['url.dll,FileProtocolHandler', 'http://localhost:1234/?key=x'] }
  );
  assert.deepEqual(
    browserLauncherForPlatform('http://localhost:1234/?key=x', { platform: 'linux', osRelease: '', env: { DISPLAY: ':0' } }),
    { bin: 'xdg-open', args: ['http://localhost:1234/?key=x'] }
  );
  assert.equal(
    browserLauncherForPlatform('http://localhost:1234/?key=x', { platform: 'linux', osRelease: '', env: {} }),
    null
  );
});

test('uses bounded exponential reconnect delays', () => {
  assert.equal(MIN_RECONNECT_MS, 500);
  assert.equal(MAX_RECONNECT_MS, 30000);
  assert.equal(TOMBSTONE_AFTER_MS, 15000);
  assert.equal(nextReconnectDelay(500, 30000), 1000);
  assert.equal(nextReconnectDelay(20000, 30000), 30000);
  assert.equal(nextReconnectDelay(30000, 30000), 30000);
});
