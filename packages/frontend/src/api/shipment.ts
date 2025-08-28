import request from './request';

export function getShipments() {
  return request.get('/api/shipments');
}
export function addShipment(data: any) {
  return request.post('/api/shipments', data);
}
export function updateShipment(id: number, data: any) {
  return request.put(`/api/shipments/${id}`, data);
}
export function deleteShipment(id: number) {
  return request.delete(`/api/shipments/${id}`);
}
