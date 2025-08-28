export function getOrderCount() {
  return request.get('/api/orders/count');
}
import request from './request';

export function getOrders() {
  return request.get('/api/orders');
}
export function addOrder(data: any) {
  return request.post('/api/orders', data);
}
export function updateOrder(id: number, data: any) {
  return request.put(`/api/orders/${id}`, data);
}
export function deleteOrder(id: number) {
  return request.delete(`/api/orders/${id}`);
}
export function getOrderDetail(id: number) {
  return request.get(`/api/orders/${id}`);
}
