/** Pure cart domain module: stores only known product IDs and integer quantities. */
export const products = Object.freeze([
  {id:'notebook',name:'Field Notes Book',category:'organization',description:'Hardcover grid notebook for project planning.',price:1800},
  {id:'stand',name:'Aluminum Stand',category:'tools',description:'Adjustable stand for a comfortable desktop setup.',price:4200},
  {id:'tray',name:'Desk Tray',category:'organization',description:'Compact organizer for cables and small essentials.',price:2400},
  {id:'ruler',name:'Precision Ruler',category:'tools',description:'Machined 15 cm ruler with a matte finish.',price:1200}
].map(Object.freeze));
const productMap = new Map(products.map(product => [product.id, product]));
export function normalizeCart(value) {
  if (!Array.isArray(value)) return [];
  const map = new Map();
  for (const line of value) {
    if (!line || !productMap.has(line.id) || !Number.isInteger(line.quantity) || line.quantity < 1) continue;
    map.set(line.id, Math.min(99,(map.get(line.id) ?? 0)+line.quantity));
  }
  return Array.from(map, ([id,quantity]) => ({id,quantity}));
}
export function changeQuantity(cart,id,delta) {
  const clean = normalizeCart(cart);
  if (!productMap.has(id) || !Number.isInteger(delta)) return clean;
  const existing = clean.find(line => line.id === id);
  const quantity = Math.max(0, Math.min(99, (existing?.quantity ?? 0) + delta));
  const remaining=clean.filter(line => line.id!==id);
  if (quantity>0) remaining.splice(existing ? clean.indexOf(existing) : remaining.length,0,{id,quantity});
  return remaining;
}
export function removeLine(cart,id) { return normalizeCart(cart).filter(line=>line.id!==id); }
export function summarize(cart) {
  const lines=normalizeCart(cart).map(line=>({...line,product:productMap.get(line.id)}));
  return {lines,count:lines.reduce((sum,line)=>sum+line.quantity,0),subtotal:lines.reduce((sum,line)=>sum+line.quantity*line.product.price,0)};
}
export const formatPrice=cents=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
export function readCart(storage) {
  try { return normalizeCart(JSON.parse(storage.getItem('studio-demo-cart') ?? '[]')); } catch { return []; }
}
export function writeCart(storage,cart) {
  try { storage.setItem('studio-demo-cart',JSON.stringify(normalizeCart(cart))); } catch { /* session interaction still works if storage is unavailable */ }
}
