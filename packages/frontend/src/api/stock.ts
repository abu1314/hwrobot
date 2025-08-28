import request from './request';

export function getStocks() {
  return request.get('/api/stocks');
}
export function stockIn(data: any) {
  return request.post('/api/stocks/in', data);
}
export function stockOut(data: any) {
  return request.post('/api/stocks/out', data);
}
export function stockMove(data: any) {
  return request.post('/api/stocks/move', data);
}
