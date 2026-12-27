// Enjin templat: isi medan dalam document.xml sahaja; susun atur templat tidak disentuh.
const NS='http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const kids=(e,n)=>[...e.childNodes].filter(c=>c.nodeType===1&&c.namespaceURI===NS&&c.localName===n);
const all=(e,n)=>[...e.getElementsByTagNameNS(NS,n)];
const inside=(e,n,stop)=>{for(let a=e.parentNode;a&&a!==stop;a=a.parentNode)if(a.localName===n)return true;return false};
const txt=e=>all(e,'t').filter(t=>!inside(t,'txbxContent',e)).map(t=>t.textContent).join('');
const norm=s=>(s||'').replace(/\s+/g,' ').trim();
const cells=tr=>kids(tr,'tc');
const el=(d,n,a={})=>{const e=d.createElementNS(NS,'w:'+n);for(const k in a)e.setAttributeNS(NS,'w:'+k,a[k]);return e};
const clean=s=>String(s??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g,'');

function run(d,text,{b=false,i=false,sz=20}={}){
  const r=el(d,'r'),p=el(d,'rPr');r.append(p);
  p.append(el(d,'rFonts',{ascii:'Tahoma',hAnsi:'Tahoma',eastAsia:'Tahoma',cs:'Tahoma'}));
  for(const [n,v] of [['b',b],['bCs',b],['i',i],['iCs',i]])p.append(el(d,n,{val:v?'1':'0'}));
  p.append(el(d,'color',{val:'000000'}),el(d,'sz',{val:sz}),el(d,'szCs',{val:sz}));
  clean(text).split('\n').forEach((l,n)=>{if(n)r.append(el(d,'br'));
    l.split('\t').forEach((x,m)=>{if(m)r.append(el(d,'tab'));const t=el(d,'t');t.setAttribute('xml:space','preserve');t.textContent=x;r.append(t)})});
  return r;
}
const wipe=p=>[...p.childNodes].forEach(c=>{if(c.localName!=='pPr')c.remove()});
const psz=p=>{const s=kids(p,'pPr')[0]&&all(kids(p,'pPr')[0],'sz')[0];return s?+s.getAttributeNS(NS,'val'):20};
function setCell(tc,text,o={}){
  const ps=kids(tc,'p'),p=ps[0];ps.slice(1).forEach(x=>x.remove());
  const num=all(p,'numPr')[0];if(num)num.remove();
  const q=kids(p,'pPr')[0],j=q&&kids(q,'jc')[0];if(o.mid&&j)j.setAttributeNS(NS,'w:val','center');else if(o.mid&&q){const n=el(tc.ownerDocument,'jc',{val:'center'}),b=kids(q,'rPr')[0];b?b.before(n):q.append(n)}
  wipe(p);p.append(run(tc.ownerDocument,text,{sz:psz(p),...o}));
}
function para(d,{left,hang,jc='both'}={}){
  const p=el(d,'p'),q=el(d,'pPr');q.append(el(d,'spacing',{after:'0'}));
  if(left)q.append(el(d,'ind',{left,hanging:hang}));q.append(el(d,'jc',{val:jc}));p.append(q);return p;
}
const topTables=d=>all(d,'tbl').filter(t=>!inside(t,'tbl'));

function baca(d){                       // baca struktur templat
  const tb=topTables(d),groups=[],by={},sec={},harga=[],didik=[];
  tb.forEach((t,ti)=>{
    const trs=kids(t,'tr'),head=norm(txt(trs[0]));
    if(head.startsWith('Penandaan Pemantauan Harga Ubat')){
      let q=null,mode=0;
      trs.slice(1).forEach(tr=>{const c=cells(tr),x=c.map(k=>norm(txt(k)));
        if(x[0].startsWith('Pendidikan')){mode=1;return}
        if(!mode){if(x[0]){q={label:x[1],cell:c[1],opts:[]};harga.push(q)}if(q&&c.length>=4)q.opts.push({label:x[3],cell:c[2]})}
        else didik.push({label:x[1],cells:c})});
      return;
    }
    let last=null,g=null;
    trs.forEach(tr=>{const c=cells(tr);if(!c.length)return;const c0=norm(txt(c[0]));
      if(/^\d+\.\d+$/.test(c0)){
        const key=last&&c0.split('.')[0]!==last.split('.')[0]?last+'/'+c0:(last=c0);
        g={key,sec:key.split('.')[0],title:norm(txt(c[1])),tr:tr,rows:[],stock:null};groups.push(g);by[key]=g;return}
      if(c0.startsWith('Bil')){g.stock=[];return}
      if(!g)return;
      if(g.stock){g.stock.push(tr);return}
      if(c.length>=3&&c0===''){
        const v=c.slice(2);if(v.some(k=>norm(txt(k))))return;
        g.rows.push({tr,label:norm(txt(c[1])),cells:v.map(k=>{const s=kids(k,'tcPr')[0]&&all(kids(k,'tcPr')[0],'shd')[0],f=(s?.getAttributeNS(NS,'fill')||'').toLowerCase();return f&&!['auto','ffffff'].includes(f)?null:k})})}
    });
    if(trs.length===1&&/\]\s*Ada.*\]\s*Tiada/.test(head)){
      const n=tb.slice(ti+1).map(x=>txt(x).match(/^\s*(\d+)\.\d+/)).find(Boolean);if(n)sec[n[1]]=t}
  });
  return{tb,groups,by,sec,harga,didik};
}
function tick(root,label,nth=0){         // "[   ] Label" -> "[ / ] Label"
  let seen=0;
  for(const p of all(root,'p')){
    const ts=all(p,'t'),s=ts.map(t=>t.textContent).join('');
    const re=/\[(\s+)\]\s*([^\[\]]*)/g;let m;
    while(m=re.exec(s)){
      if(norm(m[2])!==label)continue;
      if(seen++<nth)continue;
      let at=m.index+1+Math.floor(m[1].length/2);
      for(const t of ts){const n=t.textContent.length;if(at<n){t.textContent=t.textContent.slice(0,at)+'/'+t.textContent.slice(at+1);t.setAttribute('xml:space','preserve');return true}at-=n}
    }
  }
  return false;
}
const beza=(a,b)=>{if(String(a).trim()===''||String(b).trim()==='')return'';const d=Math.round((Number(b)-Number(a))*100)/100;return Number.isNaN(d)?'':d===0?'nil':d>0?'+'+d:String(d)};

function drawing(d,rid,id,wcm,hcm){
  const cx=Math.round(wcm*360000),cy=Math.round(hcm*360000),x=`<w:r xmlns:w="${NS}" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${id}" name="Gambar ${id}"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${id}" name="Gambar ${id}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
  return d.importNode(new DOMParser().parseFromString(x,'application/xml').documentElement,true);
}

// S = data borang; tpl = templat JSON; imgs = {cop, lampiran:[{bytes,ext,w,h,caption}]}
async function janaDocx(S,tpl,imgs){
  const d=new DOMParser().parseFromString(tpl.parts['word/document.xml'],'application/xml'),R=baca(d),warn=[];
  const media=[],addImg=im=>{const n=media.length+1;media.push({...im,rid:'rIdApp'+n,name:`app${n}.${im.ext}`});return media[n-1]};
  const need=(ok,m)=>{if(!ok)warn.push(m)};
  const T1=R.tb[1],find=l=>all(T1,'tc').find(c=>norm(txt(c)).startsWith(l));
  const next=c=>{const k=cells(c.parentNode);return k[k.indexOf(c)+1]};
  for(const l of [S.jenisKlinik,S.jenisPeriksa])if(l)need(tick(T1,l),'Kotak '+l);
  for(const [l,v] of Object.entries(S.f)){if(!v)continue;const c=find(l);need(c,l);if(c)setCell(next(c),v)}
  if(S.permitNo||S.permitNama){const c=find('No. Permit Membeli');need(c,'No. Permit');if(c)setCell(next(c),`${S.permitNo||'-'}\nNama Pemegang Permit: ${S.permitNama||'-'}`)}
  if(S.f['No. Fail:']){const p=all(d,'p').find(p=>norm(txt(p)).startsWith('LAMPIRAN')&&norm(txt(p))!=='LAMPIRAN:');if(p){const t=all(p,'t').find(t=>t.textContent.trim());t.textContent=S.f['No. Fail:']+' '+t.textContent.trimStart();t.setAttribute('xml:space','preserve')}}
  { const c=find('Pegawai yang turut hadir'),v=next(c),names=S.turut.split('\n').map(norm).filter(Boolean),ps=kids(v,'p').filter(p=>/^\d+\./.test(norm(txt(p))));
    names.forEach((n,i)=>{let p=ps[i];if(!p){p=ps[ps.length-1].cloneNode(true);wipe(p);p.append(run(d,(i+1)+'.'));kids(v,'p').at(-1).after(p);ps.push(p)}p.append(run(d,' '+n,{sz:psz(p)}))});
    if(names.length)ps.slice(names.length).forEach(p=>p.remove()); }
  const blk=all(T1,'tc').filter(c=>/^Nama:.*Residen/.test(norm(txt(c))));
  S.orang.forEach((o,i)=>{if(!o.nama||!blk[i])return;
    for(const [l,v] of [['Nama:',o.nama],['No. K.P:',o.kp],['No. Sijil Amalan Tahunan:',o.apc]]){const p=kids(blk[i],'p').find(p=>norm(txt(p)).startsWith(l));need(p,l);if(p&&v)p.append(run(d,' '+v))}
    if(o.jenis)need(tick(blk[i],o.jenis),o.jenis)});
  for(const s in R.sec)if(S.ada[s])need(tick(R.sec[s],S.ada[s]),'Ada/Tiada '+s);
  if(S.format11)need(tick(R.by['1.1'].tr,S.format11),'Fizikal/Elektronik');
  // senarai semak: kosong = TB
  for(const g of R.groups){const tiada=S.ada[g.sec]==='Tiada';
    if(g.key==='3.2'){if(tiada)g.rows.forEach(r=>r.cells[0]&&setCell(r.cells[0],'TB'));continue}
    if(g.key==='6.1/1.1'||g.key==='7.1')continue;
    g.rows.forEach((r,i)=>r.cells.forEach((c,j)=>{if(c)setCell(c,tiada?'TB':(S.items[g.key]?.[i]?.[j]||'TB'),{mid:1})}));
    if(g.stock){const rows=tiada?[]:(S.stok[g.key]||[]).filter(r=>r.some(x=>String(x).trim()));
      if(!rows.length){setCell(cells(g.stock[0])[1],'TB');continue}
      while(g.stock.length<rows.length){const n=g.stock.at(-1).cloneNode(true);g.stock.at(-1).after(n);g.stock.push(n)}
      rows.forEach((r,i)=>[...r,beza(r[2],r[3])].forEach((x,k)=>setCell(cells(g.stock[i])[k+1],String(x))))}
  }
  const T11=R.by['6.1'].tr.parentNode;
  for(const l of S.lupusSebab){const c=all(T11,'tc').find(c=>norm(txt(c)).startsWith(l));need(c,l);if(c){const k=cells(c.parentNode);setCell(k[k.indexOf(c)-1],'/',{b:true})}}
  { const dots=all(T11,'p').filter(p=>/^[….]{20,}$/.test(norm(txt(p))));if(S.lupusCara&&dots.length){wipe(dots[0]);dots[0].append(run(d,S.lupusCara));dots.slice(1).forEach(p=>p.remove())} }
  R.harga.forEach((q,i)=>{(S.harga[i]||[]).forEach(n=>q.opts[n]&&setCell(q.opts[n].cell,'/',{b:true}));
    if(S.hargaLain[i]){const t=all(q.cell,'t').find(t=>/\.{6,}/.test(t.textContent));if(t)t.textContent=t.textContent.replace(/\.{6,}/,clean(S.hargaLain[i]))}});
  R.didik.forEach((r,i)=>{if(i<2&&S.didik[i]){const n=r.cells.findIndex(c=>norm(txt(c))===S.didik[i]);if(n>0)setCell(r.cells[n-1],'/',{b:true})}
    if(i>1&&S.didik[i]){const p=para(d);p.append(run(d,S.didik[i],{sz:18}));kids(r.cells[1],'p')[0].after(p);kids(r.cells[1],'p').slice(i===2?2:3).forEach(x=>{if(!norm(txt(x)))x.remove()})}});
  // ulasan
  { const h=all(d,'tc').find(c=>norm(txt(c))==='ULASAN PEGAWAI PEMERIKSA'),v=cells(h.parentNode).at(-1),ps=kids(v,'p'),si=ps.findIndex(p=>norm(txt(p)).startsWith('Tandatangan'));
    ps.slice(0,si).forEach(p=>p.remove());
    [...S.ulasan.split('\n'),'',''].forEach(l=>{l=l.trimEnd();let p,m;
      if(l.startsWith('## ')){p=para(d);p.append(run(d,l.slice(3),{b:true}))}
      else if(m=l.match(/^# (\d+\.)\s*(.*)/)){p=para(d,{left:720,hang:360});p.append(run(d,m[1]+'\t'+m[2],{i:true}))}
      else if(l.startsWith('- ')){p=para(d,{left:720,hang:360});p.append(run(d,'-\t'+l.slice(2)))}
      else{p=para(d);p.append(run(d,l))}ps[si].before(p)});
    kids(v,'p').forEach(p=>{const t=norm(txt(p));for(const l of ['Tandatangan','Nama','Jawatan','Tarikh'])if(t.startsWith(l+':')){wipe(p);p.append(run(d,l+': ',{b:true}));
      if(l==='Tandatangan'&&imgs.cop){const m=addImg(imgs.cop);p.append(drawing(d,m.rid,9000+media.length,6.5,6.5*m.h/m.w))}
      else{const val={Nama:S.ttNama,Jawatan:S.ttJawatan,Tarikh:S.ttTarikh}[l];if(val)p.append(run(d,val))}}}); }
  // buang semua teks merah (nota untuk pegawai)
  const reds=all(d,'r').filter(r=>all(r,'color').some(c=>(c.getAttributeNS(NS,'val')||'').toLowerCase()==='ff0000'));
  const attach=reds.map(r=>r).find(r=>/Please attach/.test(txt(r)));let anchor=null;
  if(attach){anchor=attach;while(anchor.localName!=='p')anchor=anchor.parentNode}
  if(anchor)for(const im of imgs.lampiran){const m=addImg(im),f=Math.min(14/m.w,18/m.h),p=para(d,{jc:'center'}),c=para(d,{jc:'center'}),s=para(d);
    p.append(drawing(d,m.rid,9000+media.length,m.w*f,m.h*f));c.append(run(d,im.caption||'',{b:true}));anchor.before(p,c,s)}
  reds.forEach(r=>{let p=r;while(p&&p.localName!=='p')p=p.parentNode;r.remove();
    if(p&&p.parentNode&&!norm(txt(p))&&!all(p,'drawing').length&&!(p.parentNode.localName==='tc'&&kids(p.parentNode,'p').length===1))p.remove()});
  // bungkus semula
  const z=new JSZip(),parts={...tpl.parts};parts['word/document.xml']='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+new XMLSerializer().serializeToString(d.documentElement);
  if(media.length){parts['word/_rels/document.xml.rels']=parts['word/_rels/document.xml.rels'].replace('</Relationships>',media.map(m=>`<Relationship Id="${m.rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${m.name}"/>`).join('')+'</Relationships>');
    for(const [e,t] of [['png','image/png'],['jpeg','image/jpeg']])if(media.some(m=>m.ext===e)&&!parts['[Content_Types].xml'].includes(`Extension="${e}"`))parts['[Content_Types].xml']=parts['[Content_Types].xml'].replace(/(<Types[^>]*>)/,`$1<Default Extension="${e}" ContentType="${t}"/>`)}
  z.file('[Content_Types].xml',parts['[Content_Types].xml']);
  for(const n in parts)z.file(n,parts[n],{createFolders:false});
  for(const n in tpl.bin)z.file(n,tpl.bin[n],{base64:true,createFolders:false});
  media.forEach(m=>z.file('word/media/'+m.name,m.bytes,{createFolders:false}));
  return{blob:await z.generateAsync({type:'blob',compression:'DEFLATE',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}),warn};
}
