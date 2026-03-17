export class PetStoreClient {
  constructor(request, { baseURL } = {}) {
    this.request = request;
    this.baseURL =
      baseURL ||
      process.env.PETSTORE_BASE_URL ||
      'https://petstore.swagger.io/v2';
  }

  url(p) {
    if (p.startsWith('http')) return p;
    return `${this.baseURL}${p.startsWith('/') ? '' : '/'}${p}`;
  }

  contentType(response) {
    const headers = response.headers();
    return headers['content-type'] || headers['Content-Type'] || '';
  }

  // Pet endpoints
  addPet(payload) {
    return this.request.post(this.url('/pet'), { data: payload });
  }

  updatePet(payload) {
    return this.request.put(this.url('/pet'), { data: payload });
  }

  findPetById(id) {
    return this.request.get(this.url(`/pet/${id}`));
  }

  deletePet(id) {
    return this.request.delete(this.url(`/pet/${id}`));
  }

  // Store endpoints
  placeOrder(payload) {
    return this.request.post(this.url('/store/order'), { data: payload });
  }

  findOrderById(id) {
    return this.request.get(this.url(`/store/order/${id}`));
  }

  deleteOrder(id) {
    return this.request.delete(this.url(`/store/order/${id}`));
  }
}

