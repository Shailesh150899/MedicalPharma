
(function(){
  // Year
  var y = document.getElementById("year");
  if(y){ y.textContent = new Date().getFullYear(); }

  // Simple counters (run once when visible)
  var started = false;
  function animateCount(el){
    var target = parseInt(el.getAttribute("data-count")||"0",10);
    var cur = 0;
    var step = Math.max(1, Math.floor(target/80));
    var tick = setInterval(function(){
      cur += step;
      if(cur >= target){ cur = target; clearInterval(tick); }
      el.textContent = cur;
    }, 18);
  }

  function onScroll(){
    if(started) return;
    var nums = document.querySelectorAll(".stat-num[data-count]");
    if(!nums.length) return;
    var rect = nums[0].getBoundingClientRect();
    if(rect.top < window.innerHeight - 120){
      started = true;
      nums.forEach(animateCount);
      window.removeEventListener("scroll", onScroll);
    }
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();
})();


// King Pharma Products Gallery
const KP_PRODUCTS = [{"title": "Tablets", "subtitle": "Common medicines", "img": "assets/img/products/tablets.jpg", "tag": "Popular", "desc": "Tablets category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Capsules", "subtitle": "Prescription / OTC", "img": "assets/img/products/capsules.jpg", "tag": "New", "desc": "Capsules category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Syrups", "subtitle": "Cough, cold, tonic", "img": "assets/img/products/syrups.jpg", "tag": "Best Seller", "desc": "Syrups category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Ointments", "subtitle": "Skin & pain relief", "img": "assets/img/products/ointments.jpg", "tag": "Recommended", "desc": "Ointments category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Vitamins", "subtitle": "Supplements", "img": "assets/img/products/vitamins.jpg", "tag": "Popular", "desc": "Vitamins category products are available at King Pharma. Call us for availability and guidance."}, {"title": "First Aid", "subtitle": "Bandages & essentials", "img": "assets/img/products/firstaid.jpg", "tag": "New", "desc": "First Aid category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Devices", "subtitle": "BP, glucometer, etc.", "img": "assets/img/products/devices.jpg", "tag": "Best Seller", "desc": "Devices category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Personal Care", "subtitle": "Daily essentials", "img": "assets/img/products/personalcare.jpg", "tag": "Recommended", "desc": "Personal Care category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Tablets", "subtitle": "Common medicines", "img": "assets/img/products/tablets.jpg", "tag": "Popular", "desc": "Tablets category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Capsules", "subtitle": "Prescription / OTC", "img": "assets/img/products/capsules.jpg", "tag": "New", "desc": "Capsules category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Syrups", "subtitle": "Cough, cold, tonic", "img": "assets/img/products/syrups.jpg", "tag": "Best Seller", "desc": "Syrups category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Ointments", "subtitle": "Skin & pain relief", "img": "assets/img/products/ointments.jpg", "tag": "Recommended", "desc": "Ointments category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Vitamins", "subtitle": "Supplements", "img": "assets/img/products/vitamins.jpg", "tag": "Popular", "desc": "Vitamins category products are available at King Pharma. Call us for availability and guidance."}, {"title": "First Aid", "subtitle": "Bandages & essentials", "img": "assets/img/products/firstaid.jpg", "tag": "New", "desc": "First Aid category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Devices", "subtitle": "BP, glucometer, etc.", "img": "assets/img/products/devices.jpg", "tag": "Best Seller", "desc": "Devices category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Personal Care", "subtitle": "Daily essentials", "img": "assets/img/products/personalcare.jpg", "tag": "Recommended", "desc": "Personal Care category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Tablets", "subtitle": "Common medicines", "img": "assets/img/products/tablets.jpg", "tag": "Popular", "desc": "Tablets category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Capsules", "subtitle": "Prescription / OTC", "img": "assets/img/products/capsules.jpg", "tag": "New", "desc": "Capsules category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Syrups", "subtitle": "Cough, cold, tonic", "img": "assets/img/products/syrups.jpg", "tag": "Best Seller", "desc": "Syrups category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Ointments", "subtitle": "Skin & pain relief", "img": "assets/img/products/ointments.jpg", "tag": "Recommended", "desc": "Ointments category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Vitamins", "subtitle": "Supplements", "img": "assets/img/products/vitamins.jpg", "tag": "Popular", "desc": "Vitamins category products are available at King Pharma. Call us for availability and guidance."}, {"title": "First Aid", "subtitle": "Bandages & essentials", "img": "assets/img/products/firstaid.jpg", "tag": "New", "desc": "First Aid category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Devices", "subtitle": "BP, glucometer, etc.", "img": "assets/img/products/devices.jpg", "tag": "Best Seller", "desc": "Devices category products are available at King Pharma. Call us for availability and guidance."}, {"title": "Personal Care", "subtitle": "Daily essentials", "img": "assets/img/products/personalcare.jpg", "tag": "Recommended", "desc": "Personal Care category products are available at King Pharma. Call us for availability and guidance."}];

// --- King Pharma Products Gallery (pagination + popup) ---
(function(){
  if(typeof KP_PRODUCTS === "undefined") return;
  const grid = document.getElementById("productsGrid");
  if(!grid) return;

  const perSel = document.getElementById("prodPerPage");
  const search = document.getElementById("prodSearch");
  const pag = document.getElementById("prodPagination");
  const meta = document.getElementById("prodMeta");

  const modalEl = document.getElementById("productModal");
  const modal = modalEl ? new bootstrap.Modal(modalEl) : null;
  const pmTitle = document.getElementById("pmTitle");
  const pmSub = document.getElementById("pmSub");
  const pmImg = document.getElementById("pmImg");
  const pmTag = document.getElementById("pmTag");
  const pmDesc = document.getElementById("pmDesc");

  let state = { page: 1, per: parseInt(perSel?.value || "8",10), q: "" };

  function filtered(){
    const q = (state.q || "").trim().toLowerCase();
    if(!q) return KP_PRODUCTS;
    return KP_PRODUCTS.filter(p => (p.title||"").toLowerCase().includes(q) || (p.subtitle||"").toLowerCase().includes(q));
  }

  function render(){
    const list = filtered();
    const total = list.length;
    const pages = Math.max(1, Math.ceil(total / state.per));
    state.page = Math.min(state.page, pages);

    const start = (state.page-1)*state.per;
    const end = Math.min(start + state.per, total);
    const slice = list.slice(start, end);

    grid.innerHTML = slice.map((p, idx) => `
      <div class="col-sm-6 col-lg-3">
        <div class="prod-item hover-lift" role="button" tabindex="0" data-idx="${start+idx}">
          <div class="prod-thumb">
            <img src="${p.img}" alt="${p.title}">
            <div class="prod-pill">${p.tag || "Popular"}</div>
          </div>
          <div class="prod-body">
            <div class="fw-bold">${p.title}</div>
            <div class="text-secondary small">${p.subtitle || ""}</div>
            <div class="prod-action">
              <span class="small text-secondary">Click to view</span>
              <span class="prod-btn">Open</span>
            </div>
          </div>
        </div>
      </div>
    `).join("");

    // Pagination
    pag.innerHTML = "";
    const makeBtn = (label, page, disabled=false, active=false) => {
      const li = document.createElement("li");
      li.className = "page-item" + (disabled ? " disabled" : "") + (active ? " active" : "");
      const a = document.createElement("a");
      a.className = "page-link";
      a.href = "#";
      a.textContent = label;
      a.addEventListener("click",(e)=>{
        e.preventDefault();
        if(disabled) return;
        state.page = page;
        render();
        window.scrollTo({top: 0, behavior: "smooth"});
      });
      li.appendChild(a);
      return li;
    };

    pag.appendChild(makeBtn("«", Math.max(1, state.page-1), state.page===1));
    const from = Math.max(1, state.page-2);
    const to = Math.min(pages, from+4);
    for(let p=from; p<=to; p++){
      pag.appendChild(makeBtn(String(p), p, false, p===state.page));
    }
    pag.appendChild(makeBtn("»", Math.min(pages, state.page+1), state.page===pages));

    meta.textContent = total ? `Showing ${start+1}–${end} of ${total}` : "No products found";
  }

  function openModal(globalIdx){
    const list = filtered();
    const p = list[globalIdx];
    if(!p || !modal) return;
    pmTitle.textContent = p.title || "Product";
    pmSub.textContent = p.subtitle || "";
    pmImg.src = p.img;
    pmTag.textContent = p.tag || "Popular";
    pmDesc.textContent = p.desc || "";
    modal.show();
  }

  grid.addEventListener("click", (e)=>{
    const card = e.target.closest(".prod-item");
    if(!card) return;
    const idx = parseInt(card.getAttribute("data-idx")||"0",10);
    openModal(idx);
  });
  grid.addEventListener("keydown",(e)=>{
    if(e.key !== "Enter") return;
    const card = e.target.closest(".prod-item");
    if(!card) return;
    const idx = parseInt(card.getAttribute("data-idx")||"0",10);
    openModal(idx);
  });

  perSel?.addEventListener("change", ()=>{
    state.per = parseInt(perSel.value,10);
    state.page = 1;
    render();
  });
  search?.addEventListener("input", ()=>{
    state.q = search.value;
    state.page = 1;
    render();
  });

  render();
})();
