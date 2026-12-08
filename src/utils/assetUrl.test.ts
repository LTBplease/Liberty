import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveAssetUrl } from './assetUrl';

test('resolveAssetUrl prefixes subpath base such as /Liberty/', () => {
  assert.equal(
    resolveAssetUrl('/src/assets/images/story_workshop_craft_1796744507595.jpg', '/Liberty/'),
    '/Liberty/src/assets/images/story_workshop_craft_1796744507595.jpg'
  );
  assert.equal(
    resolveAssetUrl('/src/assets/images/hero_mx5_heritage_1796744507185.jpg', '/Liberty'),
    '/Liberty/src/assets/images/hero_mx5_heritage_1796744507185.jpg'
  );
});

test('resolveAssetUrl preserves root base and avoids double-prefixing', () => {
  assert.equal(
    resolveAssetUrl('/src/assets/images/car_destiny_nb_1796744507771.jpg', '/'),
    '/src/assets/images/car_destiny_nb_1796744507771.jpg'
  );
  assert.equal(
    resolveAssetUrl('/Liberty/src/assets/images/car_liberty_na_1796744508603.jpg', '/Liberty/'),
    '/Liberty/src/assets/images/car_liberty_na_1796744508603.jpg'
  );
  assert.equal(
    resolveAssetUrl('https://example.com/photo.jpg', '/Liberty/'),
    'https://example.com/photo.jpg'
  );
});
