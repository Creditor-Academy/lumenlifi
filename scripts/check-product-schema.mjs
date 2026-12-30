import assert from 'node:assert/strict';
import { productSchema } from '../src/lib/schema.js';

const FORBIDDEN_KEYS = ['offers', 'aggregateRating', 'review'];

function assertNoForbiddenKeys(value, path = 'schema') {
  if (!value || typeof value !== 'object') return;
  for (const key of Object.keys(value)) {
    assert.equal(
      FORBIDDEN_KEYS.includes(key),
      false,
      `${path}.${key} is not allowed on Product JSON-LD`,
    );
    assertNoForbiddenKeys(value[key], `${path}.${key}`);
  }
}

function assertProduct(schema, url) {
  assert.equal(schema['@type'], 'Product');
  assert.equal(schema.url, url);
  assert.equal(schema.brand?.['@type'], 'Brand');
  assert.equal(schema.brand?.name, 'Lumen LiFi');
  assert.equal(Array.isArray(schema.image), true);
  assert.ok(schema.image.length > 0, 'image array is empty');
  for (const src of schema.image) {
    assert.match(src, /^https:\/\/.+/);
  }
  assertNoForbiddenKeys(schema);
  assert.equal(/money-back|secure checkout/i.test(JSON.stringify(schema)), false);
}

const lampInput = {
  name: 'LiFi Lamp',
  description:
    'An indoor decor Lamp for your home — stylish lighting with built-in LiFi technology. This product is available for preorder now.',
  image: '/images/pole/poles_ind.webp',
  category: 'Indoor LiFi',
};

const lamp = productSchema(lampInput);

assert.deepEqual(lamp, {
  '@type': 'Product',
  name: lampInput.name,
  description: lampInput.description,
  image: ['https://lifilumen.com/images/pole/poles_ind.webp'],
  brand: { '@type': 'Brand', name: 'Lumen LiFi' },
  category: 'Indoor LiFi',
  url: 'https://lifilumen.com/lifi-lamp',
});
assert.deepEqual(productSchema({ ...lampInput, path: '/lifi-lamp' }), lamp);
assertProduct(lamp, 'https://lifilumen.com/lifi-lamp');

const router = productSchema({
  name: 'Lumen LiFi 3-in-1 Router',
  description:
    'Meet the Lumen LiFi 3-in-1 Router: Wi-Fi 7 convenience, High-Speed Internet Li-Fi security, and DePIN tokenization that pays you for your bandwidth—all in one connectivity hub.',
  image: '/images/lifi_wifi/lifi_wifi.webp',
  category: 'Router',
  path: '/products/lumenfi-router',
});
assertProduct(router, 'https://lifilumen.com/products/lumenfi-router');
assert.deepEqual(router.image, ['https://lifilumen.com/images/lifi_wifi/lifi_wifi.webp']);

const residentialImage = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600';
const residential = [
  productSchema({
    name: 'Lumen Core Router',
    description:
      'Turns your incoming high-speed internet cables into clean light signals. It plugs right into your home connection and runs your ceiling lights without any messy radio waves.',
    image: residentialImage,
    category: 'Central Gateway Unit',
    path: '/products/residential',
  }),
  productSchema({
    name: 'Lumen Photon Antenna Light',
    description:
      'Replaces ugly radio antennas with smooth, flicker-free ceiling lights. It fills your room with beautiful warm light and super-fast internet at the exact same time.',
    image: residentialImage,
    category: 'Optical Transmitter Node',
    path: '/products/residential',
  }),
  productSchema({
    name: 'Lumen USB Dongle',
    description:
      'A small, lightweight adapter that plugs into any standard USB-C port. It has tiny light sensors inside that easily catch the internet beams from your ceiling lights.',
    image: residentialImage,
    category: 'Client Device Adapter',
    path: '/products/residential',
  }),
];

assert.equal(residential.length, 3);
for (const product of residential) {
  assertProduct(product, 'https://lifilumen.com/products/residential');
  assert.deepEqual(product.image, [residentialImage]);
}

const withoutImage = productSchema({
  name: 'Lumen Core Router',
  description: 'Turns your incoming high-speed internet cables into clean light signals.',
  category: 'Central Gateway Unit',
  path: '/products/residential',
});
assert.equal(Object.hasOwn(withoutImage, 'image'), false);
assert.equal(withoutImage.url, 'https://lifilumen.com/products/residential');
assert.equal(withoutImage.brand.name, 'Lumen LiFi');
assertNoForbiddenKeys(withoutImage);

console.log('productSchema checks passed');
