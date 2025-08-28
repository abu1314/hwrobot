import request from './request';

export function getPurchases() {
  return request.get('/api/purchases');
}
export function addPurchase(data: any) {
  return request.post('/api/purchases', data);
}
export function updatePurchase(id: number, data: any) {
  return request.put(`/api/purchases/${id}`, data);
}
export function deletePurchase(id: number) {
  return request.delete(`/api/purchases/${id}`);
}
