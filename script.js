/* ============================================================
   PROGO — Lógica (JavaScript)  ·  PROVIALIM S.A.C.
   Navegación, catálogo, carrito, despacho y entregas.
   ============================================================ */

/* ---------- Iconos SVG (línea) ---------- */
const ICONS = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/></svg>',
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.5 12h11L21 7H6"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 6h12v9H2z"/><path d="M14 9h4l3 3v3h-7z"/><circle cx="6" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/></svg>',
  pkg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7"/><circle cx="8" cy="16" r="1.2" fill="currentColor"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  logout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>',
};
function paintIcons(root=document){root.querySelectorAll('[data-i]').forEach(el=>{if(!el.dataset.done){el.innerHTML=ICONS[el.dataset.i]||'';el.dataset.done=1;}});}

/* ---------- Datos ---------- */
const PRODUCTS=[
  {id:1,name:"Aceite Vegetal Mixto 1L",sku:"AV-001 - Botella",cat:"Aceites",price:8.50,stock:"alto",unit:"Botella",avail:420,ico:"🛢️",desc:"Aceite vegetal mixto de 1 L, ideal para cocina de alto volumen. Rendimiento uniforme y sabor neutro."},
  {id:2,name:"Arroz Largo Fino 1kg",sku:"AR-012 - Bolsa",cat:"Granos",price:4.50,stock:"alto",unit:"Bolsa",avail:580,ico:"🍚",desc:"Arroz Largo Fino Cañuelas de 1 kg, elaborado con granos seleccionados de alta calidad. Ofrece una cocción uniforme, textura suelta y excelente sabor para todo tipo de preparaciones."},
  {id:3,name:"Azúcar Refinada 1kg",sku:"AZ-003 - Bolsa",cat:"Granos",price:3.80,stock:"alto",unit:"Bolsa",avail:640,ico:"🧂",desc:"Azúcar refinada de 1 kg, blanca y de disolución rápida para uso comercial e industrial."},
  {id:4,name:"Leche entera 1L",sku:"LE-032 - Caja",cat:"Lacteos",price:7.00,stock:"bajo",unit:"Caja",avail:60,ico:"🥛",desc:"Leche entera UHT de 1 L. Quedan pocas unidades disponibles en almacén."},
  {id:5,name:"Harina de trigo 1kg",sku:"HT-005 - Bolsa",cat:"Granos",price:2.50,stock:"alto",unit:"Bolsa",avail:510,ico:"🌾",desc:"Harina de trigo de 1 kg para panificación y repostería. Producto de alta rotación."},
  {id:6,name:"Jugo de Naranja 1L",sku:"JN-021 - Botella",cat:"Aceites",price:7.20,stock:"alto",unit:"Botella",avail:300,ico:"🧃",desc:"Jugo de naranja de 1 L, listo para consumo. Ideal para góndola de bebidas."},
  {id:7,name:"Yogurt 1L",sku:"YR-031 - Botella",cat:"Lacteos",price:5.50,stock:"bajo",unit:"Botella",avail:45,ico:"🥤",desc:"Yogurt bebible de 1 L. Cadena de frío garantizada. Stock limitado."},
  {id:8,name:"Fideos Spaghetti 500g",sku:"FS-018 - Bolsa",cat:"Granos",price:2.90,stock:"alto",unit:"Bolsa",avail:720,ico:"🍝",desc:"Fideos spaghetti de 500 g, calidad premium para distribución mayorista."},
];
const STOCK_LABEL={alto:"Stock alto",bajo:"Stock bajo",agotado:"Agotado"};

const DISPATCH=[
  {id:"ORD-2026-091",client:"Supermercado El Ahorro",prio:"Alta",items:14,date:"26 Jun 2026",state:"Pendiente"},
  {id:"ORD-2026-011",client:"Distribuidora Norte",prio:"Alta",items:22,date:"26 Jun 2026",state:"Pendiente"},
  {id:"ORD-2026-092",client:"Bodega Santa Rosa",prio:"Media",items:9,date:"26 Jun 2026",state:"Listo"},
];
const DELIVERIES=[
  {id:"ORD-2026-091",client:"Supermercado Central",addr:"Av. La Marina 420, San Miguel",driver:"Jorge Huanca",state:"En camino"},
  {id:"ORD-2026-021",client:"Minimarket San Juan",addr:"Jr. Huallaga 238, Cercado",driver:"Luis Quispe",state:"Asignado"},
  {id:"ORD-2026-051",client:"Bodega El Progreso",addr:"Calle Los Pinos 112, Surco",driver:"Pedro Vargas",state:"Entregado"},
];

let cart=[], currentProduct=null, currentQty=1;

/* ---------- Navegación ---------- */
const NONAV=["s-login","s-product","s-update"];
function nav(id,navKey){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('is-active'));
  const t=document.getElementById(id); if(!t)return;
  t.classList.add('is-active'); t.scrollTop=0;
  const bar=document.getElementById('bottomnav');
  if(NONAV.includes(id)){bar.classList.remove('show');}
  else{bar.classList.add('show');
    document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.k===navKey));}
  if(id==='s-cart')renderCart();
  if(id==='s-catalog')renderCatalog();
  if(id==='s-dispatch')renderDispatch();
  if(id==='s-delivery')renderDeliveries();
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-nav]'); if(!el)return;
  const [id,key]=el.dataset.nav.split(','); nav(id,key);
});

/* ---------- Toast ---------- */
let tT;
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.hidden=false;
  requestAnimationFrame(()=>t.classList.add('show'));clearTimeout(tT);
  tT=setTimeout(()=>{t.classList.remove('show');setTimeout(()=>t.hidden=true,260);},2200);}

/* ---------- 1. Login ---------- */
document.getElementById('btn-login').addEventListener('click',()=>{
  const em=document.getElementById('in-email').value.trim();
  const pw=document.getElementById('in-pass').value.trim();
  const er=document.getElementById('login-error');
  if(!em||!pw){er.hidden=false;return;}
  er.hidden=true; nav('s-dashboard','Home');
});

/* ---------- Cerrar sesión ---------- */
document.getElementById('btn-logout').addEventListener('click',()=>{
  document.getElementById('in-email').value='';
  document.getElementById('in-pass').value='';
  cart=[]; renderCart();
  nav('s-login');
  toast('Sesión cerrada');
});

/* ---------- 3. Catálogo ---------- */
let activeCat="Todos", searchText="";
function renderCatalog(){
  const items=PRODUCTS.filter(p=>(activeCat==="Todos"||p.cat===activeCat)&&
    (p.name.toLowerCase().includes(searchText.toLowerCase())||p.sku.toLowerCase().includes(searchText.toLowerCase())));
  document.getElementById('found').textContent=`${items.length} producto(s) encontrado(s)`;
  document.getElementById('product-list').innerHTML=items.map(p=>`
    <div class="pcard" data-open="${p.id}">
      <div class="pthumb">${p.ico}</div>
      <div class="pinfo">
        <p class="pname">${p.name}</p>
        <p class="psku">SKU: ${p.sku}</p>
        <span class="pprice">S/ ${p.price.toFixed(2)}</span><span class="stock ${p.stock}">${STOCK_LABEL[p.stock]}</span>
      </div>
      <button class="btn-gray">Ver<br>Detalle</button>
    </div>`).join('')||'<p class="found">Sin resultados.</p>';
}
document.getElementById('chips').addEventListener('click',e=>{
  const c=e.target.closest('.chip'); if(!c)return;
  document.querySelectorAll('#chips .chip').forEach(x=>x.classList.remove('is-active'));
  c.classList.add('is-active'); activeCat=c.dataset.cat; renderCatalog();
});
document.getElementById('search').addEventListener('input',e=>{searchText=e.target.value;renderCatalog();});
document.getElementById('product-list').addEventListener('click',e=>{
  const card=e.target.closest('[data-open]'); if(!card)return; openProduct(+card.dataset.open);
});

/* ---------- 4. Detalle ---------- */
function openProduct(id){
  currentProduct=PRODUCTS.find(p=>p.id===id); currentQty=1;
  const p=currentProduct;
  document.getElementById('product-detail').innerHTML=`
    <div class="pd-img">${p.ico}</div>
    <p class="pd-cat">${p.cat.toUpperCase()}</p>
    <h2 class="pd-name">${p.name}</h2>
    <p class="pd-desc">${p.desc}</p>
    <div class="pd-meta">
      <div><p class="lbl">Precio unitario</p><p class="big">S/ ${p.price.toFixed(2)}</p><p class="unit">por ${p.unit.toLowerCase()}</p></div>
      <div class="r"><p class="lbl">Disponibilidad</p><p class="big">${p.avail}</p><p class="unit">unidades en stock</p></div>
    </div>
    <div class="pd-fields">
      <div class="pd-field"><span>SKU</span><b>${p.sku.split(' - ')[0]}</b></div>
      <div class="pd-field"><span>Unidad de venta</span><b>${p.unit}</b></div>
      <div class="pd-field"><span>Categoría</span><b>${p.cat}</b></div>
      <div class="pd-field"><span>Estado</span><b>${p.stock==='agotado'?'Agotado':'Disponible'}</b></div>
    </div>
    <div class="pd-buy">
      <div class="stepper">
        <button class="step-sq" id="q-">−</button>
        <div class="step-val" id="q-val">1</div>
        <button class="step-sq" id="q+">+</button>
      </div>
      <button class="btn-orange" id="btn-add">Añadir a Carrito</button>
    </div>`;
  document.getElementById('q-').onclick=()=>{if(currentQty>1){currentQty--;document.getElementById('q-val').textContent=currentQty;}};
  document.getElementById('q+').onclick=()=>{currentQty++;document.getElementById('q-val').textContent=currentQty;};
  document.getElementById('btn-add').onclick=()=>{addToCart(p.id,currentQty);};
  nav('s-product');
}

/* ---------- 5. Carrito ---------- */
function addToCart(id,qty){
  const ex=cart.find(c=>c.id===id); if(ex)ex.qty+=qty; else cart.push({id,qty});
  const p=PRODUCTS.find(x=>x.id===id); toast(`✓ ${qty} × ${p.name} añadido al carrito`);
}
function renderCart(){
  const body=document.getElementById('cart-body');
  if(!cart.length){
    body.innerHTML=`<div class="cart-empty">
      <svg class="cart-svg" viewBox="0 0 120 100" fill="none">
        <circle cx="45" cy="88" r="8" fill="#1a1a1a"/><circle cx="82" cy="88" r="8" fill="#1a1a1a"/>
        <path d="M8 14h14l14 58h56" stroke="#1a1a1a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="34" y="26" width="66" height="34" rx="4" fill="#e23b32"/>
        <path d="M40 26v34M52 26v34M64 26v34M76 26v34M88 26v34M34 38h66M34 50h66" stroke="#fff" stroke-width="2"/>
      </svg>
      <h3>Tu carrito está vacío</h3>
      <p>Agrega productos desde el catálogo para generar un pedido.</p>
      <button class="btn-gray" data-nav="s-catalog,Catalogo">Ir al catálogo</button>
    </div>`;
    return;
  }
  const rows=cart.map(c=>{const p=PRODUCTS.find(x=>x.id===c.id);return `
    <div class="cart-row">
      <div class="pthumb">${p.ico}</div>
      <div class="ci"><b>${p.name}</b><small>S/ ${p.price.toFixed(2)} c/u · ${p.sku.split(' - ')[0]}</small></div>
      <div class="mini"><button data-dec="${c.id}">−</button><span>${c.qty}</span><button data-inc="${c.id}">+</button></div>
    </div>`;}).join('');
  const sub=cart.reduce((s,c)=>s+PRODUCTS.find(x=>x.id===c.id).price*c.qty,0);
  const igv=sub*0.18;
  body.innerHTML=`<div class="cart-list">${rows}</div>
    <div class="cart-sum">
      <div class="sum-row"><span>Subtotal</span><span>S/ ${sub.toFixed(2)}</span></div>
      <div class="sum-row"><span>IGV (18%)</span><span>S/ ${igv.toFixed(2)}</span></div>
      <div class="sum-row tot"><span>Total</span><span>S/ ${(sub+igv).toFixed(2)}</span></div>
      <button class="btn-orange" id="btn-confirm">Confirmar pedido</button>
    </div>`;
  body.querySelector('#btn-confirm').onclick=()=>{cart=[];renderCart();toast('✓ Pedido confirmado — ORD-2026-093');setTimeout(()=>nav('s-status','Compras'),900);};
}
document.getElementById('cart-body').addEventListener('click',e=>{
  const inc=e.target.dataset.inc,dec=e.target.dataset.dec;
  if(inc){cart.find(x=>x.id==inc).qty++;renderCart();}
  if(dec){const c=cart.find(x=>x.id==dec);c.qty--;if(c.qty<=0)cart=cart.filter(x=>x.id!=dec);renderCart();}
});

/* ---------- 7. Despacho ---------- */
let dispatchFilter="Todos";
function renderDispatch(){
  const items=DISPATCH.filter(d=>dispatchFilter==="Todos"||d.state===dispatchFilter);
  document.getElementById('dispatch-list').innerHTML=items.map(d=>`
    <div class="opcard" data-card="${d.id}">
      <div class="op-top"><span class="op-id">${d.id}</span><span class="op-state">${d.state}</span></div>
      <p class="op-line">${d.client}</p>
      <p class="op-line">Prioridad ${d.prio}</p>
      <p class="op-line meta">${d.items} Productos&nbsp;&nbsp;&nbsp;Fecha: ${d.date}</p>
      <button class="btn-orange" data-dispatch="${d.id}">Marcar como despachado</button>
    </div>`).join('')||'<p class="found">Sin pedidos en esta vista.</p>';
}
document.getElementById('dispatch-tabs').addEventListener('click',e=>{
  const t=e.target.closest('.tab'); if(!t)return;
  document.querySelectorAll('#dispatch-tabs .tab').forEach(x=>x.classList.remove('is-active'));
  t.classList.add('is-active'); dispatchFilter=t.dataset.f; renderDispatch();
});
document.getElementById('dispatch-list').addEventListener('click',e=>{
  const b=e.target.closest('[data-dispatch]'); if(!b)return;
  b.textContent='✓ Despachado — cliente notificado'; b.classList.add('done');
  toast(`Pedido ${b.dataset.dispatch} marcado como despachado`);
});

/* ---------- 8. Entregas ---------- */
let deliveryFilter="Todos";
function renderDeliveries(){
  const items=DELIVERIES.filter(d=>deliveryFilter==="Todos"||d.state===deliveryFilter);
  const badge=s=>s==="Entregado"?"green":"blue";
  document.getElementById('delivery-list').innerHTML=items.map(d=>`
    <div class="dcard">
      <div class="dc-top"><span class="dc-id">${d.id}</span><span class="badge ${badge(d.state)}">${d.state}</span></div>
      <p class="dc-line">${d.client}</p>
      <p class="dc-line">${d.addr}</p>
      <p class="dc-line">${d.driver}</p>
      <div class="dc-btns">
        ${d.state==="Entregado"
          ? `<button class="btn-gray full" data-view="${d.id}">Ver detalle</button>`
          : `<button class="btn-gray" data-view="${d.id}">Ver detalle</button>
             <button class="btn-gray" data-upd="${d.id}">Actualizar estado</button>`}
      </div>
    </div>`).join('')||'<p class="found">Sin entregas en esta vista.</p>';
}
document.getElementById('delivery-chips').addEventListener('click',e=>{
  const c=e.target.closest('.chip'); if(!c)return;
  document.querySelectorAll('#delivery-chips .chip').forEach(x=>x.classList.remove('is-active'));
  c.classList.add('is-active'); deliveryFilter=c.dataset.f; renderDeliveries();
});
document.getElementById('delivery-list').addEventListener('click',e=>{
  const u=e.target.closest('[data-upd]'), v=e.target.closest('[data-view]');
  if(u)openUpdate(u.dataset.upd);
  else if(v)nav('s-status','Compras');
});

/* ---------- 9. Actualizar estado ---------- */
let selStatus="En camino";
function openUpdate(id){
  const d=DELIVERIES.find(x=>x.id===id)||DELIVERIES[0]; selStatus="En camino";
  document.getElementById('update-body').innerHTML=`
    <div class="info-card">
      <h3 class="h-plain sm">INFORMACIÓN DEL PEDIDO</h3>
      <div class="info-grid" style="margin-top:12px">
        <div><span>N° Pedido</span><b>${d.id}</b></div>
        <div><span>Estado actual</span><b>${d.state}</b></div>
        <div><span>Cliente</span><b>${d.client}</b></div>
        <div><span>Conductor</span><b>${d.driver}</b></div>
      </div>
      <div class="info-full"><span style="font-size:12.5px;color:#666">Dirección de entrega</span><b style="display:block;font-size:15px">${d.addr}</b></div>
    </div>
    <h3 class="upd-h">CAMBIAR ESTADO A</h3>
    <div id="opts">
      <div class="opt sel" data-s="En camino"><span data-i="truck"></span><div class="ot"><b>En camino</b><small>El conductor se dirige al punto de entrega</small></div><span class="rd"></span></div>
      <div class="opt" data-s="Entregado"><span data-i="pkg"></span><div class="ot"><b>Entregado</b><small>La mercancía fue entregada al cliente</small></div><span class="rd"></span></div>
    </div>
    <p class="obs-label">Observación (opcional)</p>
    <textarea class="obs" placeholder="Ej. Cliente no se encontraba, se dejó con portero"></textarea>
    <div class="upd-actions">
      <button class="btn-orange" id="btn-save">Guardar cambios</button>
      <button class="btn-gray" data-nav="s-delivery,Entrega">Cancelar</button>
    </div>`;
  paintIcons(document.getElementById('update-body'));
  document.getElementById('opts').addEventListener('click',e=>{
    const o=e.target.closest('.opt'); if(!o)return;
    document.querySelectorAll('#opts .opt').forEach(x=>x.classList.remove('sel'));
    o.classList.add('sel'); selStatus=o.dataset.s;
  });
  document.getElementById('btn-save').onclick=()=>{toast(`Estado actualizado a "${selStatus}" — cliente notificado`);setTimeout(()=>nav('s-delivery','Entrega'),800);};
  nav('s-update');
}

/* ---------- Init ---------- */
paintIcons();
renderCatalog(); renderDispatch(); renderDeliveries(); renderCart();
