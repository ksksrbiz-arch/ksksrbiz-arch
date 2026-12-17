import {products,changeQuantity,removeLine,summarize,formatPrice,readCart,writeCart} from './cart.mjs';
const $=id=>document.getElementById(id);
const field=(node,key,value)=> {node.querySelector('[data-field="'+key+'"]').textContent=value;};
const clone=id=>$(id).content.firstElementChild.cloneNode(true);
let storage;
try { storage=window.localStorage; } catch { storage=null; }
let cart=readCart(storage);
function renderProducts() {
  const category=$('category').value;
  const filtered=products.filter(product=>category==='all'||category===product.category);
  $('products').replaceChildren(...filtered.map(product=>{
    const card=clone('product-template');
    field(card,'category',product.category);field(card,'name',product.name);
    field(card,'description',product.description);field(card,'price',formatPrice(product.price));
    const add=card.querySelector('button');add.dataset.id=product.id;add.setAttribute('aria-label','Add '+product.name);
    return card;
  }));
}
function renderCart() {
  const active=document.activeElement;
  const focus=active instanceof HTMLElement && $('cart-lines').contains(active) ? {id:active.dataset.id,action:active.dataset.action} : null;
  const summary=summarize(cart);
  $('cart-count').textContent=summary.count+' '+(summary.count===1?'item':'items');
  $('subtotal').textContent=formatPrice(summary.subtotal);
  $('empty').hidden=summary.lines.length>0;$('clear').disabled=summary.lines.length===0;
  $('cart-lines').replaceChildren(...summary.lines.map(({id,quantity,product})=>{
    const line=clone('line-template');
    field(line,'name',product.name);field(line,'price',formatPrice(product.price*quantity));
    field(line,'quantity',quantity);
    for(const button of line.querySelectorAll('button')) {
      button.dataset.id=id;
      button.setAttribute('aria-label',button.dataset.action+' '+product.name);
      if(button.dataset.action==='increase')button.disabled=quantity===99;
    }
    return line;
  }));
  if(focus) {
    const replacement=[...$('cart-lines').querySelectorAll('button')].find(b=>b.dataset.id===focus.id&&b.dataset.action===focus.action&&!b.disabled);
    (replacement??$('cart-lines').querySelector('button:not(:disabled)')??$('products').querySelector('button'))?.focus();
  }
}
function commit(next,message) {
  cart=next;writeCart(storage,cart);renderCart();$('status').textContent=message+' '+summarize(cart).count+' items in order.';
}
$('category').addEventListener('change',renderProducts);
$('products').addEventListener('click',event=>{
  const button=event.target.closest('button[data-action="add"]');if(!button)return;
  const product=products.find(item=>item.id===button.dataset.id);if(!product)return;
  const next=changeQuantity(cart,product.id,1);
  commit(next,summarize(next).count===summarize(cart).count?'Quantity limit reached.':product.name+' added.');
});
$('cart-lines').addEventListener('click',event=>{
  const button=event.target.closest('button[data-action]');if(!button)return;
  const {id,action}=button.dataset;
  if(action==='remove')commit(removeLine(cart,id),'Item removed.');
  if(action==='increase'||action==='decrease')commit(changeQuantity(cart,id,action==='increase'?1:-1),'Quantity updated.');
});
$('clear').addEventListener('click',()=>{commit([],'Order cleared.');$('products').querySelector('button')?.focus();});
renderProducts();renderCart();
