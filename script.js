const products=[
{id:1,name:"Noctis 40",collection:"NOCTIS",movement:"Automatic",gender:"Men",price:1290,img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=85"},
{id:2,name:"Aurelis 38",collection:"AURELIS",movement:"Automatic",gender:"Women",price:1450,img:"https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85"},
{id:3,name:"Élan 36",collection:"ÉLAN",movement:"Quartz",gender:"Women",price:890,img:"https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=900&q=85"},
{id:4,name:"Noctis Chronograph",collection:"NOCTIS",movement:"Chronograph",gender:"Men",price:1690,img:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85"},
{id:5,name:"Heritage 42",collection:"HERITAGE",movement:"Automatic",gender:"Men",price:1190,img:"https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=900&q=85"},
{id:6,name:"Meridian 38",collection:"MERIDIAN",movement:"Quartz",gender:"Women",price:990,img:"https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=900&q=85"},
{id:7,name:"Atelier 40",collection:"ATELIER",movement:"Automatic",gender:"Unisex",price:1580,img:"https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=85"},
{id:8,name:"Eclipse 42",collection:"ECLIPSE",movement:"Automatic",gender:"Unisex",price:1390,img:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85"}
];

let cart=JSON.parse(localStorage.getItem("aurelis-cart")||"[]"),
wishlist=JSON.parse(localStorage.getItem("aurelis-wish")||"[]");

const $=s=>document.querySelector(s);


/* =========================
   PRODUCTS
========================= */

function renderProducts(){
  $("#productGrid").innerHTML=products.slice(0,4).map(productCard).join("");
  $("#wishCount").textContent=wishlist.length;
  $("#cartCount").textContent=cart.reduce((a,i)=>a+i.qty,0);
}

function productCard(p){
  return `
    <article class="product-card">

      <button class="wish" onclick="toggleWish(${p.id})">
        ${wishlist.includes(p.id)?"♥️":"♡"}
      </button>

      <div class="product-image" onclick="openProductDetail(${p.id})">
        <img src="${p.img}" alt="${p.name}">
      </div>

      <div class="product-meta">
        <p>${p.collection} · ${p.movement} · ${p.gender}</p>

        <h3>${p.name}</h3>

        <span class="price">$${p.price.toLocaleString()}</span>

        <button
          class="text-link"
          style="display:block;margin-top:10px"
          onclick="addCart(${p.id})">
          Add to bag →
        </button>
      </div>

    </article>
  `;
}


/* =========================
   INDIVIDUAL PRODUCT WINDOW
========================= */

function openProductDetail(id){

  const p=products.find(x=>x.id===id);

  if(!p)return;

  $("#productDetailContent").innerHTML=`
    <div class="product-detail">

      <div class="product-detail-image">
        <img src="${p.img}" alt="${p.name}">
      </div>

      <div class="product-detail-info">

        <p class="eyebrow">${p.collection} COLLECTION</p>

        <h2>${p.name}</h2>

        <p class="detail-price">$${p.price.toLocaleString()}</p>

        <p class="detail-description">
          A refined ${p.gender.toLowerCase()} timepiece from the ${p.collection} collection,
          designed around precision, proportion and timeless character.
        </p>

        <div class="detail-specs">

          <div>
            <span>Collection</span>
            <span>${p.collection}</span>
          </div>

          <div>
            <span>Movement</span>
            <span>${p.movement}</span>
          </div>

          <div>
            <span>Gender</span>
            <span>${p.gender}</span>
          </div>

          <div>
            <span>Price</span>
            <span>$${p.price.toLocaleString()}</span>
          </div>

        </div>

        <button
          class="btn btn-dark full"
          onclick="addCart(${p.id});closeModals()">
          Add to bag
        </button>

      </div>

    </div>
  `;

  openModal("#productDetailModal");
}


/* =========================
   WISHLIST
========================= */

function toggleWish(id){
  wishlist=wishlist.includes(id)
    ?wishlist.filter(x=>x!==id)
    :[...wishlist,id];

  localStorage.setItem("aurelis-wish",JSON.stringify(wishlist));

  renderProducts();

  toast(
    wishlist.includes(id)
      ?"Added to wishlist"
      :"Removed from wishlist"
  );
}


/* =========================
   CART
========================= */

function addCart(id){

  let item=cart.find(x=>x.id===id);

  item
    ?item.qty++
    :cart.push({id,qty:1});

  localStorage.setItem("aurelis-cart",JSON.stringify(cart));

  renderProducts();

  toast("Added to your bag");
}


/* =========================
   MODALS
========================= */

function openModal(id){
  $(id).classList.add("open");
  document.body.classList.add("modal-open");
}

function closeModals(){
  document.querySelectorAll(".modal").forEach(x=>x.classList.remove("open"));
  document.body.classList.remove("modal-open");
}


/* =========================
   PRODUCT BROWSER
========================= */

function openProductBrowser(filter){

  let list=products;

  if(filter!=="All"){
    list=
      filter==="Men"||filter==="Women"
        ?products.filter(p=>p.gender===filter)
        :products.filter(p=>p.collection===filter);
  }

  $("#browserEyebrow").textContent=
    filter==="All"
      ?"AURELIS TIMEPIECES"
      :filter+" COLLECTION";

  $("#browserTitle").textContent=
    filter==="All"
      ?"All watches"
      :filter+" watches";

  $("#browserGrid").innerHTML=list.map(productCard).join("");

  openModal("#productBrowserModal");
}


/* =========================
   ARTICLES
========================= */

const articles=[
[
" WATCH GUIDES",
"Automatic vs. quartz: understanding the difference",
"An automatic watch turns the motion of your wrist into stored energy through its winding system, while a quartz movement uses a battery and electronic oscillator for precise timekeeping. The right choice depends on the experience you want from your watch: mechanical character or effortless precision."
],
[
"CRAFTSMANSHIP",
"Why proportions matter in watch design",
"A watch can be beautifully made and still feel wrong on the wrist if its proportions are unbalanced. Case diameter, thickness, lug length, dial spacing and strap width work together to create the visual rhythm that makes a timepiece feel natural."
],
[
"CARE GUIDE",
"Five habits that keep a timepiece beautiful",
"Keep your watch clean and dry, store it safely when it is not being worn, avoid unnecessary shocks, respect its water-resistance rating and follow a sensible servicing routine. Small habits protect both the appearance and the mechanism."
],
[
"HOROLOGY",
"Inside the quiet language of mechanical watches",
"Mechanical watches communicate through details: the sweep of a hand, the geometry of a bridge and the tactile response of a crown. Their appeal is less about technology for its own sake and more about seeing precision expressed through physical craft."
],
[
"BRAND STORIES",
"How a timeless dial begins with a simple idea",
"Great dial design starts with restraint. The markers, hands, typography and negative space must work together without competing for attention. At Aurelis, every decision begins with clarity and ends with character."
]
];

function openArticle(i){
  $("#articleType").textContent=articles[i][0];
  $("#articleTitle").textContent=articles[i][1];
  $("#articleBody").textContent=articles[i][2];
  openModal("#articleModal");
}


/* =========================
   BAG
========================= */

function renderCart(){

  let rows=cart.map(i=>{

    let p=products.find(x=>x.id===i.id);

    return `
      <div class="cart-row">

        <img src="${p.img}" alt="${p.name}">

        <div>

          <h4>${p.name}</h4>

          <p>$${p.price.toLocaleString()}</p>

          <div class="cart-controls">

            <button
              class="qty-btn"
              onclick="changeQuantity(${p.id},-1)">
              −
            </button>

            <span class="qty-number">${i.qty}</span>

            <button
              class="qty-btn"
              onclick="changeQuantity(${p.id},1)">
              +
            </button>

            <button
              class="delete-btn"
              onclick="removeCart(${p.id})">
              DLT
            </button>

          </div>

        </div>

      </div>
    `;

  }).join("");

  $("#cartItems").innerHTML=
    rows||"<p>Your bag is currently empty.</p>";

  $("#cartTotal").textContent=
    "$"+cartValue().toLocaleString();
}


/* =========================
   QUANTITY
========================= */

function changeQuantity(id,change){

  let item=cart.find(x=>x.id===id);

  if(!item)return;

  item.qty+=change;

  if(item.qty<=0){
    cart=cart.filter(x=>x.id!==id);
  }

  localStorage.setItem(
    "aurelis-cart",
    JSON.stringify(cart)
  );

  renderProducts();
  renderCart();
}


/* =========================
   DELETE
========================= */

function removeCart(id){

  cart=cart.filter(x=>x.id!==id);

  localStorage.setItem(
    "aurelis-cart",
    JSON.stringify(cart)
  );

  renderProducts();
  renderCart();

  toast("Item removed from your bag");
}


/* =========================
   CART VALUE
========================= */

function cartValue(){

  return cart.reduce(
    (a,i)=>
      a+
      products.find(p=>p.id===i.id).price*i.qty,
    0
  );
}


/* =========================
   CHECKOUT
========================= */

function updateCheckout(){

  let value=cartValue();

  let charge=
    $("#deliveryArea").value==="inside"
      ?80
      :150;

  $("#checkoutWatchValue").textContent=
    "$"+value.toLocaleString();

  $("#deliveryCharge").textContent=
    "$"+charge.toLocaleString();

  $("#checkoutTotal").textContent=
    "$"+(value+charge).toLocaleString();
}


/* =========================
   TOAST
========================= */

function toast(t){

  let e=$("#toast");

  e.textContent=t;

  e.classList.add("show");

  setTimeout(
    ()=>e.classList.remove("show"),
    1800
  );
}


/* =========================
   HEADER BUTTONS
========================= */

$("#cartBtn").onclick=()=>{
  renderCart();
  openModal("#cartModal");
};

$("#searchBtn").onclick=()=>{
  openModal("#searchModal");
};

$("#wishlistBtn").onclick=()=>{
  toast(
    wishlist.length
      ?`${wishlist.length} saved timepiece${wishlist.length>1?"s":""}`
      :"Your wishlist is empty"
  );
};


/* =========================
   CLOSE MODALS
========================= */

document
  .querySelectorAll(".modal-close")
  .forEach(b=>b.onclick=closeModals);

document
  .querySelectorAll(".modal")
  .forEach(m=>
    m.addEventListener("click",e=>{
      if(e.target===m)closeModals();
    })
  );


/* =========================
   SEARCH
========================= */

$("#searchInput").addEventListener("input",e=>{

  let q=e.target.value.toLowerCase();

  $("#searchResults").innerHTML=
    products
      .filter(p=>
        (p.name+p.collection+p.movement+p.gender)
        .toLowerCase()
        .includes(q)
      )
      .map(p=>`
        <div class="search-result">
          <strong>${p.name}</strong>
          <br>
          <small>
            ${p.collection} · ${p.movement} · ${p.gender}
            · $${p.price.toLocaleString()}
          </small>
        </div>
      `)
      .join("")
      ||
      "<p>No results found.</p>";
});


/* =========================
   MOBILE MENU
========================= */

$("#menuBtn").onclick=()=>
  $("#mobileDrawer").classList.add("open");

$("#drawerClose").onclick=()=>
  $("#mobileDrawer").classList.remove("open");

document
  .querySelectorAll(".mobile-drawer a")
  .forEach(a=>
    a.onclick=()=>
      $("#mobileDrawer").classList.remove("open")
  );


/* =========================
   NEWSLETTER
========================= */

$("#newsletterForm").onsubmit=e=>{

  e.preventDefault();

  toast("Thank you — you're on the list.");

  e.target.reset();
};


/* =========================
   CHECKOUT BUTTON
========================= */

$("#checkoutBtn").onclick=()=>{

  if(!cart.length){

    toast("Your bag is empty");

    return;
  }

  updateCheckout();

  openModal("#checkoutModal");
};

$("#deliveryArea").onchange=updateCheckout;


/* =========================
   CHECKOUT SUBMIT
========================= */

$("#checkoutForm").onsubmit=e=>{

  e.preventDefault();

  toast(
    "Order received — we'll contact you for confirmation."
  );

  e.target.reset();

  setTimeout(
    closeModals,
    900
  );
};


/* =========================
   HEADER SCROLL
========================= */

window.addEventListener(
  "scroll",
  ()=>
    $("#header").classList.toggle(
      "scrolled",
      scrollY>30
    )
);


/* =========================
   INITIAL RENDER
========================= */

renderProducts();