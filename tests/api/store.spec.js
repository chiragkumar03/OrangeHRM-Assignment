import { test, expect } from '@playwright/test';
import { PetStoreClient } from '../../CommonUtils/petstoreClient';
import { buildOrder, buildPet } from '../../test-data/factories';

test.describe('Store endpoints', () => {
  test('Place an order for a pet (positive)', async ({ request }) => {
    const client = new PetStoreClient(request);

    const pet = buildPet();
    const createPet = await test.step('Create pet', async () => client.addPet(pet));
    expect(createPet.status()).toBe(200);

    const order = buildOrder({ petId: pet.id });
    const res = await test.step('POST /store/order', async () => client.placeOrder(order));
    expect(res.status(), 'Expected 200 on place order').toBe(200);
    expect(client.contentType(res)).toContain('application/json');
    const body = await res.json();
    expect(body).toMatchObject({ id: order.id, petId: pet.id, quantity: order.quantity });
  });

  test('Find purchase order by ID (positive)', async ({ request }) => {
    const client = new PetStoreClient(request);

    const pet = buildPet();
    const createPet = await test.step('Create pet', async () => client.addPet(pet));
    expect(createPet.status()).toBe(200);

    const order = buildOrder({ petId: pet.id });
    const place = await test.step('Create order', async () => client.placeOrder(order));
    expect(place.status()).toBe(200);

    const res = await test.step('GET /store/order/{id}', async () => client.findOrderById(order.id));
    expect(res.status(), 'Expected 200 on find order by id').toBe(200);
    expect(client.contentType(res)).toContain('application/json');
    const body = await res.json();
    expect(body).toMatchObject({ id: order.id, petId: pet.id });
  });

  test('Delete purchase order (positive) and verify not found', async ({ request }) => {
    const client = new PetStoreClient(request);

    const pet = buildPet();
    const createPet = await test.step('Create pet', async () => client.addPet(pet));
    expect(createPet.status()).toBe(200);

    const order = buildOrder({ petId: pet.id });
    const place = await test.step('Create order', async () => client.placeOrder(order));
    expect(place.status()).toBe(200);

    const del = await test.step('DELETE /store/order/{id}', async () => client.deleteOrder(order.id));
    expect([200, 204]).toContain(del.status());

    const getAfter = await test.step('GET /store/order/{id} after delete', async () => client.findOrderById(order.id));
    expect(getAfter.status()).toBe(404);
  });

  test('Find purchase order by ID (negative) - invalid id format', async ({ request }) => {
    const client = new PetStoreClient(request);
    const badId = 'abc';

    const res = await test.step('GET /store/order/{id} invalid id', async () => client.findOrderById(badId));
    expect([400, 404]).toContain(res.status());
  });

  test('Find purchase order by ID (negative) - non-existent id', async ({ request }) => {
    const client = new PetStoreClient(request);
    const missing = 999999999999;

    const res = await test.step('GET /store/order/{id} missing id', async () => client.findOrderById(missing));
    expect(res.status()).toBe(404);
  });
});

