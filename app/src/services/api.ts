const API_URL = 'http://localhost:3000/api';

export const api = {
  // Productos
  getProducts: async () => {
    const res = await fetch(`${API_URL}/products`);
    return res.json();
  },
  
  getProduct: async (id: string) => {
    const res = await fetch(`${API_URL}/products/${id}`);
    return res.json();
  },
  
  createProduct: async (formData: FormData) => {
    const res = await fetch(`${API_URL}/products`, {
      method: 'POST',
      body: formData,
    });
    return res.json();
  },
  
  updateProduct: async (id: string, formData: FormData) => {
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: 'PUT',
      body: formData,
    });
    return res.json();
  },
  
  deleteProduct: async (id: string) => {
    const res = await fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
    });
    return res.json();
  },
};