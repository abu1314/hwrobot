import request from './request';

export function getQualityChecks() {
  return request.get('/api/quality-checks');
}
export function addQualityCheck(data: any) {
  return request.post('/api/quality-checks', data);
}
export function updateQualityCheck(id: number, data: any) {
  return request.put(`/api/quality-checks/${id}`, data);
}
export function deleteQualityCheck(id: number) {
  return request.delete(`/api/quality-checks/${id}`);
}
