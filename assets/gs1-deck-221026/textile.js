/* Textile art direction and supporting standards examples. */
if(!film){
 const removed=stage.querySelector('.adoption-table')?.closest('.slide');
 if(removed){const i=[...stage.children].indexOf(removed);removed.remove();notes.splice(i,1);maxBuild.splice(i,1)}
 const textileAssets={'textile-retail-exhibition.webp':'/assets/gs1-deck-221026/textile-retail-exhibition.webp','footwear-circular-passport.webp':'/assets/gs1-deck-221026/footwear-circular-passport.webp','denim-nfc-passport.webp':'/assets/gs1-deck-221026/denim-nfc-passport.webp','textile-cafe-qr-scan.webp':'/assets/gs1-deck-221026/textile-cafe-qr-scan.webp','denim-stock-qr-tags.webp':'/assets/gs1-deck-221026/denim-stock-qr-tags.webp','textile-workbench.png':'/assets/gs1-deck-221026/textile-workbench.png','textile-garment.png':'/assets/gs1-deck-221026/textile-garment.png','textile-repair.png':'/assets/gs1-deck-221026/textile-repair.png','passport-qr-live.svg':'/assets/gs1-deck-221026/passport-qr-live.svg','gs1-global-logo.png':'/assets/gs1-deck-221026/gs1-global-logo.png'};
 const photo=(name,cls='textile-photo',alt='')=>`<img class="${cls}" src="${textileAssets[name]}" alt="${alt}" draggable="false">`;
 const addBackdrop=(el,name)=>{el.classList.add('textile-title');el.insertAdjacentHTML('afterbegin',`<div class="textile-backdrop" aria-hidden="true">${photo(name)}</div>`)};
 addBackdrop(stage.querySelector('.cover-slide'),'textile-garment.png');
 addBackdrop(stage.children[1],'textile-workbench.png');stage.children[1].classList.add('swapped-cover-background');
 [...stage.querySelectorAll('.chapter-slide')].forEach((el,i)=>addBackdrop(el,['textile-workbench.png','textile-retail-exhibition.webp','textile-repair.png'][i]));
 addBackdrop(stage.querySelector('.brand-close'),'textile-garment.png');
 const sme=stage.querySelector('.sme-person');
 sme.querySelector('svg')?.remove();sme.querySelector('.choice-connectors')?.remove();
 sme.querySelector('p').insertAdjacentHTML('afterend','<video class="sme-maker sme-video" src="/assets/gs1-deck-221026/sme-stockroom-scan.mp4" poster="/assets/gs1-deck-221026/sme-stockroom-poster.webp" muted loop playsinline controls preload="metadata" aria-label="A small business scanning a product code in its stockroom"></video>');
 const smeVideo=sme.querySelector('video');smeVideo.muted=true;
 const syncSmeVideo=()=>{if(sme.closest('.slide').classList.contains('active')&&!reduced.matches)smeVideo.play().catch(()=>{});else smeVideo.pause()};
 new MutationObserver(syncSmeVideo).observe(sme.closest('.slide'),{attributes:true,attributeFilter:['class']});reduced.addEventListener('change',syncSmeVideo);
 stage.querySelector('.hero-engine').insertAdjacentHTML('beforeend',`<div class="engine-textile">${photo('textile-workbench.png','','Garment specifications and swatches beside a denim jacket')}<span>The garment. Its sources. One record.</span></div>`);
 const standards=stage.querySelector('.standards-layout');standards.closest('.slide').classList.add('standards-examples');
 standards.querySelector('.passport-top').insertAdjacentHTML('afterbegin',photo('textile-cafe-qr-scan.webp','passport-garment','A person in a navy T-shirt showing a product QR code on their phone'));
 const layers=[...standards.querySelectorAll('.layer')];
 const popup=(id,label,content)=>`<div class="standard-flash-wrap"><button class="standard-flash" aria-expanded="false" aria-controls="${id}">${label}<span aria-hidden="true">↗</span></button><div class="flash-popup" id="${id}" hidden role="region" aria-label="${label} example"><button class="flash-close" aria-label="Close example">×</button>${content}</div></div>`;
 layers.forEach(row=>{const label=row.querySelector('small'),copy=row.querySelector(':scope>div');copy.prepend(label)});
 layers[0].insertAdjacentHTML('beforeend',popup('gs1-cta-pop','CTA to GS1',`<p class="flash-eyebrow">On our website</p><h3>A Digital Link starts with your GTIN.</h3><a class="cta-capture" href="https://activatedigital.ai/gs1-digital-link-generator" target="_blank" rel="noopener"><img src="/assets/gs1-deck-221026/gs1-cta-example.png" alt="Website call to action: Get one from GS1 UK. Already have one? Check it."></a><a class="flash-link" href="https://www.gs1uk.org/about-us/membership/get-a-barcode" target="_blank" rel="noopener">Get one from GS1 UK ↗</a>`));
 layers[1].insertAdjacentHTML('beforeend',popup('gtm-pack-pop','Full GTM pack',`<p class="flash-eyebrow">The downloaded passport pack</p><h3>dpp-pack-9506000134352-v1</h3><div class="pack-files"><div class="pack-folder"><b>▰ print/</b><span>print-sheet-a4.pdf, print-sheet-a4.svg</span></div><div class="pack-folder"><b>▰ qr/</b><span>qr-code-9506000134352.svg, qr-code-9506000134352.pdf, qr-code-9506000134352.eps, qr-code-9506000134352-300dpi.png, qr-code-9506000134352-600dpi.png</span></div><div class="pack-folder"><b>▰ barcode/</b><span>ean-13-9506000134352.svg, ean-13-9506000134352.pdf, ean-13-9506000134352.eps, ean-13-9506000134352-300dpi.png, ean-13-9506000134352-600dpi.png</span></div><div class="pack-folder"><b>▰ passport/</b><span>passport.html, passport.json, passport.jsonld, linkset.json</span></div><div class="pack-folder"><b>▰ declaration/</b><span>declaration-of-conformity.txt, declaration-of-conformity.json</span></div><div class="pack-folder"><b>▰ labels/</b><span>label-text.txt</span></div></div><a class="flash-link" href="https://dppcode.org/p/9506000134352/pack.zip" target="_blank" rel="noopener">Download the actual pack ↗</a>`));
 layers[2].insertAdjacentHTML('beforeend',`<a class="standard-flash qr-flash" href="${LINK}" target="_blank" rel="noopener" aria-label="Scan or open the live passport">${photo('passport-qr-live.svg','','Scan to open the real passport')}<span>Scan the<br>passport ↗</span></a>`);
 layers[3].insertAdjacentHTML('beforeend','<a class="standard-flash" href="https://eur-lex.europa.eu/eli/reg/2024/1781/oj" target="_blank" rel="noopener">Covers (EU)<br>2024/1781 <span aria-hidden="true">↗</span></a>');
 layers[4].insertAdjacentHTML('beforeend',`<a class="standard-flash logo-flash" href="https://www.gs1.org" target="_blank" rel="noopener" aria-label="Visit GS1.org">${photo('gs1-global-logo.png','','GS1')}<span>GS1.org ↗</span></a>`);
 function close(w){w.querySelector('button.standard-flash').setAttribute('aria-expanded','false');w.querySelector('.flash-popup').hidden=true;w.closest('.layer').classList.remove('example-open')}
 const wraps=[...stage.querySelectorAll('.standard-flash-wrap')];
 wraps.forEach(w=>{const btn=w.querySelector('button.standard-flash'),panel=w.querySelector('.flash-popup');
  w.addEventListener('click',e=>e.stopPropagation());
  btn.addEventListener('click',()=>{const show=panel.hidden;wraps.forEach(close);panel.hidden=!show;btn.setAttribute('aria-expanded',String(show));w.closest('.layer').classList.toggle('example-open',show)});
  w.querySelector('.flash-close').addEventListener('click',()=>{close(w);btn.focus()});
  let leaveTimer;w.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')leaveTimer=setTimeout(()=>{if(!w.matches(':hover'))close(w)},200)});w.addEventListener('pointerenter',()=>clearTimeout(leaveTimer));
  w.addEventListener('focusout',e=>{if(!w.contains(e.relatedTarget))close(w)});
 });
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.standard-flash-wrap'))wraps.forEach(close)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const w=wraps.find(x=>!x.querySelector('.flash-popup').hidden);if(w){e.preventDefault();e.stopImmediatePropagation();close(w);w.querySelector('button.standard-flash').focus()}}},true);
 new MutationObserver(()=>{if(!standards.closest('.slide').classList.contains('active'))wraps.forEach(close)}).observe(standards.closest('.slide'),{attributes:true,attributeFilter:['class']});
 const regulation=stage.querySelector('.regulation-model');regulation.insertAdjacentHTML('beforeend',photo('denim-stock-qr-tags.webp','regulation-textile','Folded jeans with product QR code tags'));
 const business=stage.querySelector('.business-case .case-test-header');business.insertAdjacentHTML('afterend',photo('denim-nfc-passport.webp','business-textile','An NFC-enabled denim label beside a phone showing its product passport'));
 const pilot=stage.querySelector('.action-case:not(.business-case) .pilot-photo');pilot.src='/assets/gs1-deck-221026/footwear-circular-passport.webp';pilot.alt='A running shoe product tag beside its circular product passport on a phone';
 // The same blue-edge rows as the Measurement explanation, without tick badges.
 stage.querySelectorAll('.standard-tick,.measure-list .pilot-check').forEach(el=>el.remove());
 stage.querySelectorAll('.case-kpi-unit').forEach(el=>{el.parentElement.querySelector('b').append(' · '+el.textContent);el.remove()});
 renderSlide();
}
