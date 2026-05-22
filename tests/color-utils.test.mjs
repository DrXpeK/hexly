import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  parseHex,
  rgbToHex,
  rgbToHsl,
  rgbToHsv,
  formatRgb,
  formatHsl,
  formatHsv,
  allFormats,
} from '../extension/color-utils.js';

test('parseHex accepts 6-digit, 3-digit and with/without #', () => {
  assert.deepEqual(parseHex('#FF0000'), { r: 255, g: 0, b: 0 });
  assert.deepEqual(parseHex('00ff00'), { r: 0, g: 255, b: 0 });
  assert.deepEqual(parseHex('#fff'), { r: 255, g: 255, b: 255 });
});

test('parseHex rejects invalid input', () => {
  assert.equal(parseHex('xyz'), null);
  assert.equal(parseHex('#12345'), null);
  assert.equal(parseHex(123), null);
});

test('rgbToHex round-trips and uppercases', () => {
  assert.equal(rgbToHex({ r: 255, g: 0, b: 0 }), '#FF0000');
  assert.equal(rgbToHex({ r: 0, g: 0, b: 0 }), '#000000');
  assert.equal(rgbToHex({ r: 52, g: 152, b: 219 }), '#3498DB');
});

test('rgbToHsl on primary red', () => {
  assert.deepEqual(rgbToHsl({ r: 255, g: 0, b: 0 }), { h: 0, s: 100, l: 50 });
});

test('rgbToHsv on primary red', () => {
  assert.deepEqual(rgbToHsv({ r: 255, g: 0, b: 0 }), { h: 0, s: 100, v: 100 });
});

test('grayscale has zero saturation', () => {
  assert.deepEqual(rgbToHsl({ r: 128, g: 128, b: 128 }), { h: 0, s: 0, l: 50 });
  assert.deepEqual(rgbToHsv({ r: 128, g: 128, b: 128 }), { h: 0, s: 0, v: 50 });
});

test('formatters produce CSS-style strings', () => {
  assert.equal(formatRgb({ r: 255, g: 0, b: 0 }), 'rgb(255, 0, 0)');
  assert.equal(formatHsl({ h: 0, s: 100, l: 50 }), 'hsl(0, 100%, 50%)');
  assert.equal(formatHsv({ h: 0, s: 100, v: 100 }), 'hsv(0, 100%, 100%)');
});

test('allFormats returns every representation for a known color', () => {
  assert.deepEqual(allFormats('#3498DB'), {
    hex: '#3498DB',
    rgb: 'rgb(52, 152, 219)',
    hsl: 'hsl(204, 70%, 53%)',
    hsv: 'hsv(204, 76%, 86%)',
  });
});

test('allFormats returns null for invalid input', () => {
  assert.equal(allFormats('nope'), null);
});
