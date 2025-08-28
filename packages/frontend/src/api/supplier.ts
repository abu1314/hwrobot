export function getSupplierCount() {
  return request.get('/api/suppliers/count');
}
import request from './request';

export function getSuppliers() {
  return request.get('/api/suppliers');

}


export function addSupplier(data: any) {
  return request.post('/api/suppliers', data);
}
export function updateSupplier(id: number, data: any) {
  return request.put(`/api/suppliers/${id}`, data);
}
export function deleteSupplier(id: number) {
  return request.delete(`/api/suppliers/${id}`);
}
