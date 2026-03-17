import { test, expect } from '@playwright/test';
import { PetStoreClient } from '../../CommonUtils/petstoreClient';
import { buildPet } from '../../test-data/factories';

test.describe('Pet endpoints', () => {
  test('Add a new pet (positive)', async ({ request }) => {
    const client = new PetStoreClient(request);
    const pet = buildPet();

    const res = await test.step('POST /pet', async () => client.addPet(pet));
    expect(res.status(), 'Expected 200 on add pet').toBe(200);
    expect(client.contentType(res)).toContain('application/json');
    const body = await res.json();
    expect(body).toMatchObject({ id: pet.id, name: pet.name, status: pet.status });
  });

  test('Update an existing pet (positive)', async ({ request }) => {
    const client = new PetStoreClient(request);
    const pet = buildPet();

    const create = await test.step('Create pet', async () => client.addPet(pet));
    expect(create.status()).toBe(200);

    const updated = { ...pet, status: 'sold', name: `${pet.name}-updated` };
    const res = await test.step('PUT /pet', async () => client.updatePet(updated));
    expect(res.status(), 'Expected 200 on update').toBe(200);
    expect(client.contentType(res)).toContain('application/json');
    const body = await res.json();
    expect(body).toMatchObject({ id: pet.id, name: updated.name, status: updated.status });
  });

  test('Find pet by ID (positive)', async ({ request }) => {
    const client = new PetStoreClient(request);
    const pet = buildPet();

    const create = await test.step('Create pet', async () => client.addPet(pet));
    expect(create.status()).toBe(200);

    const res = await test.step('GET /pet/{id}', async () => client.findPetById(pet.id));
    expect(res.status(), 'Expected 200 on find by id').toBe(200);
    expect(client.contentType(res)).toContain('application/json');
    const body = await res.json();
    expect(body).toMatchObject({ id: pet.id, name: pet.name });
  });

  test('Delete a pet (positive) and verify not found', async ({ request }) => {
    const client = new PetStoreClient(request);
    const pet = buildPet();

    const create = await test.step('Create pet', async () => client.addPet(pet));
    expect(create.status()).toBe(200);

    const del = await test.step('DELETE /pet/{id}', async () => client.deletePet(pet.id));
    expect([200, 204]).toContain(del.status());

    const getAfter = await test.step('GET /pet/{id} after delete', async () => client.findPetById(pet.id));
    expect([404, 400]).toContain(getAfter.status());
  });

  test('Find pet by ID (negative) - invalid id format', async ({ request }) => {
    const client = new PetStoreClient(request);
    const badId = 'not-a-number';

    const res = await test.step('GET /pet/{id} invalid id', async () => client.findPetById(badId));
    expect([400, 404]).toContain(res.status());
  });

  test('Update pet (negative) - missing id', async ({ request }) => {
    const client = new PetStoreClient(request);
    const pet = buildPet({ id: undefined });
    delete pet.id;

    const res = await test.step('PUT /pet without id', async () => client.updatePet(pet));
    expect([200, 400, 500]).toContain(res.status());
  });
});

