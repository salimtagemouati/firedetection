import test from 'node:test';
import assert from 'node:assert/strict';
import { predictionsFrom, boxStyle } from '../src/lib/predictions.ts';

const fire = {x: 100, y: 50, width: 80, height: 20, confidence: 0.8, class: 'fire'};
test('boxes are relative to the image, not the padded container', () => {
  assert.deepEqual(boxStyle(fire, 200, 100), {left:'30%', top:'40%', width:'40%', height:'20%'});
  assert.deepEqual(boxStyle(fire, 200, 400), {left:'30%', top:'10%', width:'40%', height:'5%'});
});
test('empty results differ from malformed responses', () => {
  assert.deepEqual(predictionsFrom({predictions: []}), []);
  assert.deepEqual(predictionsFrom({predictions: [fire]}), [fire]);
  for (const response of [null, {}, {predictions: [{}]}, {predictions: [{...fire, x:NaN}]}]) {
    assert.throws(() => predictionsFrom(response), /Invalid prediction/);
  }
});
