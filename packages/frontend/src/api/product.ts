export function getProductCount() {
  return request.get('/api/products/count');
}
import request from './request';

export function getProducts() {
  return request.get('/api/products');
}
export function addProduct(data: any) {
  return request.post('/api/products', data);
}
export function updateProduct(id: number, data: any) {
  return request.put(`/api/products/${id}`, data);
}
export function deleteProduct(id: number) {
  return request.delete(`/api/products/${id}`);
}
