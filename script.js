const menu=document.getElementById("menu"),nav=document.getElementById("nav");
if(menu&&nav){menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
const welcome=document.getElementById("welcome");if(welcome){setTimeout(()=>{welcome.classList.add("leaving");setTimeout(()=>welcome.remove(),450);},3550);}
const form=document.getElementById("quote-form");if(form){form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);const msg="Hello SADEB Logistics, I would like a quotation.\n\nName: "+d.get("name")+"\nPhone: "+d.get("phone")+"\nEmail: "+(d.get("email")||"Not provided")+"\nService: "+d.get("service")+"\nShipment details: "+d.get("details");window.open("https://wa.me/2348132608849?text="+encodeURIComponent(msg),"_blank","noopener");});}

// Close the mobile menu on outside taps and Escape.
if(menu&&nav){
 const closeMenu=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');};
 document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
}
// Service details are opened from the image card, including on touch devices.
const serviceInfo={
 docs:['Documentation','We assist with the preparation and coordination of shipping and import documentation.',['PAAR documentation support','Form M processing support','Shipping documents and related paperwork']],
 port:['Clearing and forwarding','We coordinate the clearing and onward movement of cargo.',['Cargo release coordination','Shipping and clearing documentation','Forwarding and delivery coordination']],
 inspect:['Customs clearance','We support clients through customs documentation and clearance processes.',['Customs paperwork support','Clearance process coordination','Cargo release follow-up']],
 crane:['Project freight management','We plan and coordinate specialised freight movements for project cargo.',['Freight planning','Specialised cargo coordination','Movement and delivery scheduling']],
 truck:['Land transport','We coordinate road transport for cargo and consignments.',['Road freight coordination','Collection and delivery planning','Cargo movement scheduling']],
 boxes:['Goods transportation','We coordinate the movement of goods between collection and delivery points.',['Goods collection','Consignment movement','Delivery coordination']],
 global:['Global consolidation','We coordinate consolidated shipments and international freight.',['Shipment consolidation','International freight coordination','Cargo movement planning']]
};
if(document.querySelector('.service')){
 const dialog=document.createElement('dialog');dialog.className='service-dialog';dialog.setAttribute('aria-labelledby','service-title');
 dialog.innerHTML='<button class="dialog-close" type="button" aria-label="Close service details">×</button><img alt=""><div class="dialog-body"><h2 id="service-title"></h2><p class="service-description"></p><ul></ul><a class="btn" href="contact.html#quote">Enquire about this service →</a></div>';
 document.body.appendChild(dialog);let lastTrigger=null;
 const openService=(key,card)=>{const info=serviceInfo[key];if(!info)return;lastTrigger=card.querySelector('a');const img=dialog.querySelector('img');img.src=card.querySelector('img').currentSrc||card.querySelector('img').src;img.alt=info[0];dialog.querySelector('h2').textContent=info[0];dialog.querySelector('.service-description').textContent=info[1];const ul=dialog.querySelector('ul');ul.replaceChildren();info[2].forEach(t=>{const li=document.createElement('li');li.textContent=t;ul.appendChild(li);});dialog.showModal();document.body.classList.add('dialog-open');};
 document.querySelectorAll('.service').forEach(card=>{const link=card.querySelector('a');if(!link)return;const key=link.getAttribute('href').split('#')[1];if(!serviceInfo[key])return;
 card.addEventListener('click',e=>{e.preventDefault();openService(key,card);});});
 dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');if(lastTrigger)lastTrigger.focus();});
 // Existing home-page links and bookmarked service URLs open the same details.
 const key=location.hash.slice(1);if(serviceInfo[key]){const card=[...document.querySelectorAll('.service')].find(c=>c.querySelector('a')?.getAttribute('href').split('#')[1]===key);if(card)openService(key,card);}
}
// Scroll reveals on every page, with reduced-motion and no-JS fallbacks.
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target);}}),{threshold:0.08});
 document.querySelectorAll('main section, main .service, footer .footer-inner').forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});
}
