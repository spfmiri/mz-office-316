// Legacy .xls: SheetJS reads values and formulas; the BIFF8 records below supply fonts, fills, borders, sizes and merges.
const XLS97=(()=>{
const PAL='000000FFFFFFFF000000FF000000FFFFFF00FF00FF00FFFF8000000080000000808080008000800080 80C0C0C08080809999FF993366FFFFCCCCFFFF660066FF80800066CCCCCCFF000080FF00FFFFFF0000FFFF8000808000000080800000FF00CCFFCCFFFFCCFFCCFFFF9999CCFFFF99CCCC99FFFFCC993366FF33CCCC99CC00FFCC00FF9900FF6600666699969696003366339966003300333300993300993366333399333333'.replace(/ /g,'').match(/.{6}/g);
const BD=[null,'thin','medium','dashed','dotted','thick','double','hair','mediumDashed','dashDot','mediumDashDot','dashDotDot','mediumDashDotDot','slantDashDot'],FL=[null,'solid','mediumGray','darkGray','lightGray','darkHorizontal','darkVertical','darkDown','darkUp','darkGrid','darkTrellis','lightHorizontal','lightVertical','lightDown','lightUp','lightGrid','lightTrellis','gray125','gray0625'];
function read(buf){
  const u=new Uint8Array(buf),sj=XLSX.read(u,{type:'array',cellFormula:true,cellNF:true,cellDates:false,bookVBA:true}),wb=new ExcelJS.Workbook(),lost=[];
  let info=null;try{info=biff(u)}catch(e){console.warn(e)}
  const meta=sj.Workbook?.Sheets||[];
  sj.SheetNames.forEach((n,k)=>{const s=sj.Sheets[n],I=info?.sheets.find(x=>x.name===n);if(!s||s['!type']==='chart'){lost.push('chart sheets');return}
    const ws=wb.addWorksheet(n,{state:['visible','hidden','veryHidden'][meta[k]?.Hidden||0]});
    for(const a in s){if(a[0]==='!')continue;const c=s[a];if(c.v===undefined&&!c.f)continue;const q=ws.getCell(a);let v=c.t==='e'?{error:c.w||'#N/A'}:c.v;const z=c.z&&c.z!=='General'?c.z:null;
      if(c.f)q.value={formula:c.f,result:v};else q.value=c.t==='n'&&z&&/[ymdhs]/i.test(z.replace(/"[^"]*"|\[[^\]]*\]|\\./g,''))&&v>=0?new Date(Math.round((v-25569)*864e5)):v;if(z)q.numFmt=z;
      if(c.l?.Target&&!c.f)q.value={text:String(c.w??c.v),hyperlink:c.l.Target}}
    if(I){for(const [r,c,x] of I.cells){const st=info.style(x);if(st){const q=ws.getCell(r+1,c+1);q.style={...st,numFmt:st.numFmt||q.numFmt}}}
      for(const [a,b,w,h] of I.cols)for(let c=a;c<=Math.min(b,255);c++){const q=ws.getColumn(c+1);q.width=w;if(h)q.hidden=true}
      for(const [r,h,hid] of I.rows){const q=ws.getRow(r+1);if(h)q.height=h;if(hid)q.hidden=true}
      ws.views=[{state:I.frozen?'frozen':'normal',xSplit:I.frozen?.[0]||0,ySplit:I.frozen?.[1]||0,showGridLines:I.grid}];if(I.setup)ws.pageSetup={...ws.pageSetup,...I.setup}
      if(I.charts)lost.push('charts');if(I.pivot)lost.push('pivot tables (values are kept)');if(I.draw&&!I.charts)lost.push('pictures or shapes')}
    const R=Math.max(ws.rowCount,1),C=Math.max(ws.columnCount,1);for(const m of s['!merges']||[]){let r=m.e.r+1,c=m.e.c+1;if((r-m.s.r)*(c-m.s.c)>5000){r=Math.max(m.s.r+1,Math.min(r,R));c=Math.max(m.s.c+1,Math.min(c,Math.min(C,60)))}if((r-m.s.r)*(c-m.s.c)<200000)try{ws.mergeCells(m.s.r+1,m.s.c+1,r,c)}catch{}}});
  const names=(sj.Workbook?.Names||[]).filter(n=>n.Ref&&!/#REF/.test(n.Ref)).map(n=>({name:n.Name.replace(/^(Print_Area|Print_Titles)$/,'_xlnm.$1'),ref:n.Ref,local:n.Sheet!=null?sj.SheetNames[n.Sheet]:null}));
  return{wb,names,lost:[...new Set(lost)],cfb:u}}
function biff(u){
  const cf=XLSX.CFB.read(u,{type:'array'}),e=XLSX.CFB.find(cf,'/Workbook')||XLSX.CFB.find(cf,'Workbook');if(!e)return null;const b=e.content instanceof Uint8Array?e.content:Uint8Array.from(e.content),D=new DataView(b.buffer,b.byteOffset,b.length),u8=o=>b[o],u16=o=>D.getUint16(o,true),u32=o=>D.getUint32(o,true),f64=o=>D.getFloat64(o,true);
  if(u16(0)!==0x809||u16(4)!==0x600)return null;const str=(o,n,w)=>{let s='';for(let i=0;i<n;i++)s+=String.fromCharCode(w?u16(o+2*i):u8(o+i));return s};
  const fonts=[],fm={},xf=[],pal=PAL.slice(),bs=[];let p=0;
  for(;p+4<=b.length;){const t=u16(p),n=u16(p+2),o=p+4;p=o+n;if(t===0x0A)break;
    if(t===0x31){const g=u16(o+2);fonts.push({size:u16(o)/20,italic:!!(g&2),strike:!!(g&8),icv:u16(o+4),bold:u16(o+6)>=600,vert:u16(o+8),underline:u8(o+10),name:str(o+16,u8(o+14),u8(o+15)&1)})}
    else if(t===0x41E)fm[u16(o)]=str(o+5,u16(o+2),u8(o+4)&1);else if(t===0xE0)xf.push(o);else if(t===0x92)for(let i=0;i<u16(o);i++){const q=o+2+4*i;pal[i]=[u8(q),u8(q+1),u8(q+2)].map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase()}
    else if(t===0x85)bs.push({pos:u32(o),type:u8(o+5),name:str(o+8,u8(o+6),u8(o+7)&1)});else if(t===0x2F)return null}
  const col=i=>i>=8&&i<64?{argb:'FF'+pal[i-8]}:i<8?{argb:'FF'+PAL[i]}:null,memo={};
  const style=i=>{if(memo[i]!==undefined)return memo[i];const o=xf[i];if(o===undefined)return memo[i]=null;const fi=u16(o),f=fonts[fi>=4?fi-1:fi],al=u8(o+6),B=u32(o+10),C=u32(o+14),K=u16(o+18),s={};
    if(f){s.font={name:f.name,size:f.size};for(const k of ['bold','italic','strike'])if(f[k])s.font[k]=true;if(f.underline)s.font.underline=({2:'double',0x21:'singleAccounting',0x22:'doubleAccounting'})[f.underline]||true;if(f.vert)s.font.vertAlign=f.vert===1?'superscript':'subscript';const c=f.icv===0x7FFF?null:col(f.icv);if(c)s.font.color=c}
    const h=[null,'left','center','right','fill','justify','centerContinuous','distributed'][al&7],v=['top','middle','bottom','justify','distributed'][al>>4&7],a={};if(h)a.horizontal=h;a.vertical=v||'bottom';if(al&8)a.wrapText=true;const ro=u8(o+7);if(ro)a.textRotation=ro===255?'vertical':ro>90?90-ro:ro;if(u8(o+8)&15)a.indent=u8(o+8)&15;s.alignment=a;
    const bd={},put=(k,d,c)=>{if(BD[d])bd[k]={style:BD[d],color:col(c)||{argb:'FF000000'}}};put('left',B&15,B>>>16&127);put('right',B>>>4&15,B>>>23&127);put('top',B>>>8&15,C&127);put('bottom',B>>>12&15,C>>>7&127);if(Object.keys(bd).length)s.border=bd;
    const pt=C>>>26;if(FL[pt])s.fill={type:'pattern',pattern:FL[pt],fgColor:col(K&127)||{argb:'FF000000'},bgColor:col(K>>7&127)||{argb:'FFFFFFFF'}};const nf=u16(o+2);if(fm[nf])s.numFmt=fm[nf];return memo[i]=s};
  const sheets=bs.filter(s=>s.type===0).map(s=>{const S={name:s.name,cells:[],cols:[],rows:[],grid:true};let q=s.pos,d=0;
    for(;q+4<=b.length;){const t=u16(q),n=u16(q+2),o=q+4;q=o+n;if(t===0x809){d++;if(d>1&&u16(o+2)===0x20)S.charts=true;continue}if(t===0x0A){if(--d<=0)break;continue}if(d>1)continue;
      if(t===0x203||t===0x27E||t===0xFD||t===0x201||t===0x06||t===0x205||t===0x204)S.cells.push([u16(o),u16(o+2),u16(o+4)]);
      else if(t===0xBD){const c=u16(o+2);for(let i=0;i<(n-6)/6;i++)S.cells.push([u16(o),c+i,u16(o+4+6*i)])}else if(t===0xBE){const c=u16(o+2);for(let i=0;i<(n-6)/2;i++)S.cells.push([u16(o),c+i,u16(o+4+2*i)])}
      else if(t===0x7D)S.cols.push([u16(o),u16(o+2),u16(o+4)/256,u16(o+8)&1]);else if(t===0x208){const g=u16(o+12);S.rows.push([u16(o),g&0x40?(u16(o+6)&0x7FFF)/20:0,g&0x20])}
      else if(t===0x23E){const g=u16(o);S.fz=g&8;S.grid=!!(g&2)}else if(t===0x41&&S.fz)S.frozen=[u16(o),u16(o+2)];else if(t===0xB0)S.pivot=true;else if(t===0xEC&&n>200)S.draw=true;
      else if(t===0xA1){const g=u16(o+10);if(!(g&4))S.setup={paperSize:u16(o)||9,orientation:g&2?'portrait':'landscape',scale:u16(o+2)||100,fitToWidth:u16(o+6),fitToHeight:u16(o+8)}}}
    return S});
  return{sheets,style}}
// ---------- VBA source (MS-OVBA) ----------
function unpack(b){if(b[0]!==1)throw Error('bad VBA container');const out=[];let p=1;while(p+2<=b.length){const h=b[p]|b[p+1]<<8,end=Math.min(b.length,p+(h&0xFFF)+3),st=out.length;p+=2;if(!(h&0x8000)){while(p<end)out.push(b[p++]);continue}
  while(p<end){const f=b[p++];for(let i=0;i<8&&p<end;i++){if(!(f>>i&1)){out.push(b[p++]);continue}const t=b[p]|b[p+1]<<8;p+=2;const d=out.length-st;let n=4;while((1<<n)<d)n++;const m=0xFFFF>>n,L=(t&m)+3,O=(t>>(16-n))+1;for(let k=0;k<L;k++)out.push(out[out.length-O])}}}return Uint8Array.from(out)}
function vba(u){const cf=XLSX.CFB.read(u,{type:'array'}),get=n=>{const i=cf.FullPaths.findIndex(x=>x.toLowerCase().endsWith(n));return i<0?null:Uint8Array.from(cf.FileIndex[i].content||[])},dir=get('/vba/dir');if(!dir)return[];
  const d=unpack(dir),D=new DataView(d.buffer),mods=[];let p=0,cp=1252,m=null;while(p+6<=d.length){const id=D.getUint16(p,true);let n=D.getUint32(p+2,true);p+=6;if(id===9)n=6;if(id===3)cp=D.getUint16(p,true);const s=()=>{try{return new TextDecoder('windows-'+cp).decode(d.slice(p,p+n))}catch{return new TextDecoder('windows-1252').decode(d.slice(p,p+n))}};
    if(id===0x19)mods.push(m={name:s()});else if(id===0x1A&&m)m.stream=s();else if(id===0x31&&m)m.off=D.getUint32(p,true);p+=n}
  let dec;try{dec=new TextDecoder('windows-'+cp)}catch{dec=new TextDecoder('windows-1252')}
  return mods.map(x=>{let code='';try{const b=get('/vba/'+x.stream.toLowerCase());code=dec.decode(unpack(b.slice(x.off)))}catch{code='(This module could not be read.)'}return{name:x.name,code:code.replace(/^Attribute VB_.*\r?\n/gm,'').trim()}}).filter(x=>x.code)}
return{read,vba}})();
