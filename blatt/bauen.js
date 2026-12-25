// Baut deutsch.webp (32 Karten, 8 x 4) und zeichen.webp (4 Farbzeichen) aus german.svgz.
// Aufruf: node bauen.js (braucht Playwright mit Chromium). Lizenz: GPL-2.0-or-later, siehe LIES-MICH.md
const fs=require('fs'),zlib=require('zlib'),path=require('path');
const {chromium}=require('playwright');
const W=260,H=377,Z=96,PAPIER='#fffdf6';
const quelle=zlib.gunzipSync(fs.readFileSync(path.join(__dirname,'german.svgz'))).toString();
(async()=>{
  const b=await chromium.launch(),pg=await b.newPage();
  const out=await pg.evaluate(async({quelle,W,H,Z,PAPIER})=>{
    const FARBE={c:['club','fancy-acorn'],s:['spade','fancy-leaf'],h:['heart','heart'],d:['diamond','bell']};
    const RANG={J:'jack',Q:'queen',K:'king',T:'10','7':'7','8':'8','9':'9'};
    const doc=new DOMParser().parseFromString(quelle,'image/svg+xml'),XL='http://www.w3.org/1999/xlink';
    // Die kleinen Eckzeichen entfallen, das Spiel setzt eigene, größere
    doc.querySelectorAll('g[id^="g-"] > use').forEach(u=>{if(/^#i(\d+|[kou])$/.test(u.getAttributeNS(XL,'href')))u.remove()});
    const defs=[...doc.documentElement.children].filter(e=>e.localName==='defs').map(e=>new XMLSerializer().serializeToString(e)).join('');
    const L='#2a1a10',beide=x=>x+`<g transform="rotate(180 50 72.5)">${x}</g>`;
    const blume=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${[0,60,120,180,240,300].map(a=>`<path d="M0 0-3-8 0-6 3-8z" fill="#2c5fa8" stroke="${L}" stroke-width=".6" stroke-linejoin="round" transform="rotate(${a})"/>`).join('')}<circle r="2.2" fill="#f3b82c" stroke="${L}" stroke-width=".6"/></g>`;
    const daus=z=>{
      const blatt=[[15,53,-35],[25,63,10],[85,53,35],[75,63,-10]].map(([x,y,a])=>`<path d="M0 5C-5 0-4-5 0-9 4-5 5 0 0 5z" transform="translate(${x} ${y}) rotate(${a})" fill="#0b8a14" stroke="${L}" stroke-width=".7"/>`).join('');
      return beide(`<path d="M50 70C32 69 18 60 13 44M50 70c18-1 32-10 37-26" fill="none" stroke="#0b7a12" stroke-width="1.8"/>${blatt}<use xlink:href="#${z}" transform="translate(53 38) scale(1.75)"/>`)
        +`<g stroke="${L}" stroke-width=".9" stroke-linejoin="round"><path d="M5 66l12 1v11l-12 1 4-6.5zM95 66l-12 1v11l12 1-4-6.5z" fill="#b01219"/><path d="M13 65c25-4 49 4 74 0v15c-25 4-49-4-74 0z" fill="#f3c62c"/></g>${blume(50,72.5,.85)}${blume(29,71.6,.5)}${blume(71,73.4,.5)}`;
    };
    const karte=(f,r)=>r==='A'?daus(FARBE[f][1]):beide(`<g transform="translate(50 72.5) scale(.64) translate(-66 -105.8)"><use xlink:href="#g-${RANG[r]}_${FARBE[f][0]}"/></g>`);
    const male=async(w,h,inh)=>{
      const s=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="${XL}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}<rect width="100%" height="100%" fill="${PAPIER}"/>${inh}</svg>`;
      const i=new Image();i.src=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));await i.decode();
      const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/webp',.86);
    };
    const F=['c','s','h','d'],R=['7','8','9','T','J','Q','K','A'];
    return {
      k:await male(W*8,H*4,F.flatMap((f,j)=>R.map((r,i)=>`<svg x="${i*W}" y="${j*H}" width="${W}" height="${H}" viewBox="0 0 100 145">${karte(f,r)}</svg>`)).join('')),
      z:await male(Z*4,Z,F.map((f,i)=>`<svg x="${i*Z}" width="${Z}" height="${Z}" viewBox="-16.5 -16.5 33 33"><use xlink:href="#${FARBE[f][1]}"/></svg>`).join(''))};
  },{quelle,W,H,Z,PAPIER});
  await b.close();
  const schreib=(n,d)=>fs.writeFileSync(path.join(__dirname,n),Buffer.from(d.split(',')[1],'base64'));
  schreib('deutsch.webp',out.k);schreib('zeichen.webp',out.z);
})();
