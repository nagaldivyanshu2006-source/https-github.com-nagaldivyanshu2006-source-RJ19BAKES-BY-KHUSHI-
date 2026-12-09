import test from 'node:test';
import assert from 'node:assert/strict';
import { BAKERY_PRODUCTS } from '../data/products';
import {
  addItemToBag,
  calculateBagTotals,
  calculateUnitPrice,
  filterProducts,
  updateBagItemQuantity,
  validateOrderCustomer,
} from './orderMath';

test('calculateUnitPrice scales weight multipliers and bento/cupcake upgrades accurately', () => {
  assert.equal(calculateUnitPrice(650, '0.5 kg', '0.5 kg'), 650);
  assert.equal(calculateUnitPrice(650, '1 kg', '0.5 kg'), 1200);
  assert.equal(calculateUnitPrice(390, '250g Bento', '250g Bento'), 390);
  assert.equal(calculateUnitPrice(390, '0.5 kg', '250g Bento'), 640);
  assert.equal(calculateUnitPrice(480, 'Box of 6', 'Box of 6'), 480);
  assert.equal(calculateUnitPrice(340, 'Box of 6', 'Box of 4'), 490);
});

test('filterProducts filters by category (including JustBake Premium, Bento & Cookies) and search query', () => {
  const all = filterProducts(BAKERY_PRODUCTS, 'All Bakes', '');
  assert.equal(all.length, 25);

  const premium = filterProducts(BAKERY_PRODUCTS, 'Premium Cakes', '');
  assert.equal(premium.length, 3);

  const bentos = filterProducts(BAKERY_PRODUCTS, 'Bento Cakes', '');
  assert.equal(bentos.length, 2);

  const cookies = filterProducts(BAKERY_PRODUCTS, 'Cookies', '');
  assert.equal(cookies.length, 10);

  const fusion = filterProducts(BAKERY_PRODUCTS, 'Fruit & Fusion', '');
  assert.equal(fusion.length, 4);

  const kitkat = filterProducts(BAKERY_PRODUCTS, 'All Bakes', 'kitkat');
  assert.equal(kitkat.length, 1);
  assert.equal(kitkat[0].id, 'kitkat-cake');

  const rocher = filterProducts(BAKERY_PRODUCTS, 'Premium Cakes', 'rocher');
  assert.equal(rocher.length, 1);
  assert.equal(rocher[0].id, 'rocher-hazelnut-cake');
});

test('addItemToBag merges identical customizations and separates distinct inscriptions', () => {
  const gulab = BAKERY_PRODUCTS.find((p) => p.id === 'gulab-jamun-cake')!;
  let bag = addItemToBag([], gulab, '1 kg', 'Happy Anniversary', 1);
  bag = addItemToBag(bag, gulab, '1 kg', 'happy anniversary', 2);
  assert.equal(bag.length, 1);
  assert.equal(bag[0].quantity, 3);

  bag = addItemToBag(bag, gulab, '0.5 kg', '', 1);
  assert.equal(bag.length, 2);

  bag = updateBagItemQuantity(bag, bag[1].key, -1);
  assert.equal(bag.length, 1);
});

test('calculateBagTotals applies free delivery over 1200 and pickup at 0', () => {
  const bento = BAKERY_PRODUCTS.find((p) => p.id === 'pastel-floral-bento')!;
  const smallBag = addItemToBag([], bento, '250g Bento', 'Love U', 1);
  const deliveryTotals = calculateBagTotals(smallBag, 'Local Delivery');
  assert.equal(deliveryTotals.subtotalInr, 390);
  assert.equal(deliveryTotals.deliveryFeeInr, 80);
  assert.equal(deliveryTotals.totalInr, 470);

  const pickupTotals = calculateBagTotals(smallBag, 'Home Pickup');
  assert.equal(pickupTotals.deliveryFeeInr, 0);
  assert.equal(pickupTotals.totalInr, 390);
});

test('validateOrderCustomer rejects incomplete required fields', () => {
  const invalid = validateOrderCustomer({
    customerName: '',
    phone: '123',
    occasionDate: '',
    fulfillment: 'Local Delivery',
    address: 'abc',
    notes: '',
  });
  assert.ok(invalid.customerName);
  assert.ok(invalid.phone);
  assert.ok(invalid.occasionDate);
  assert.ok(invalid.address);

  const valid = validateOrderCustomer({
    customerName: 'Ananya Sharma',
    phone: '9876543210',
    occasionDate: '2026-12-15',
    fulfillment: 'Home Pickup',
    address: '',
    notes: '',
  });
  assert.deepEqual(valid, {});
});
