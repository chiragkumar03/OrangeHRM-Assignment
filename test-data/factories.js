function nowId() {
  return Date.now();
}

export function buildPet(overrides = {}) {
  const id = overrides.id ?? nowId();
  return {
    id,
    category: { id: 1, name: 'dogs' },
    name: `pw-pet-${id}`,
    photoUrls: ['https://example.com/pet.png'],
    tags: [{ id: 1, name: 'playwright' }],
    status: 'available',
    ...overrides,
  };
}

export function buildOrder(overrides = {}) {
  const id = overrides.id ?? nowId();
  return {
    id,
    petId: overrides.petId ?? id,
    quantity: overrides.quantity ?? 1,
    shipDate: overrides.shipDate ?? new Date().toISOString(),
    status: overrides.status ?? 'placed',
    complete: overrides.complete ?? true,
    ...overrides,
  };
}

