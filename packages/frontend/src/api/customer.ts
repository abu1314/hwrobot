export function getCustomerCount() {
  return request.get('/api/customers/count');
}
import request from './request';

export function getCustomers() {
  return request.get('/api/customers');
}

export function addCustomer(data: any) {
  return request.post('/api/customers', data);
}
export function updateCustomer(id: number, data: any) {
  return request.put(`/api/customers/${id}`, data);
}
export function deleteCustomer(id: number) {
  return request.delete(`/api/customers/${id}`);
}
