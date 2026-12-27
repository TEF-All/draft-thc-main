/* ตัวอ่าน PDF ของหน้ากฎกติกาและหน้าข้อกำหนดสัตวแพทย์ ชื่อไฟล์มาจาก data-pdf ที่ #pdf-spread */
try {
const pdfjsLib=await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.min.mjs');
pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.worker.min.mjs';
const spread=document.getElementById('pdf-spread'),info=document.getElementById('pdf-info');
const btnPrev=document.getElementById('pdf-prev'),btnNext=document.getElementById('pdf-next'),btnMode=document.getElementById('pdf-mode');
let drawId=0,doc=null,page=1,twoCol=window.innerWidth>760;
async function renderPage(num){
  const p=await doc.getPage(num),vp=p.getViewport({scale:1.5});
  const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
  await p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;
  return c;
}
async function draw(){
  if(!doc)return;
  spread.classList.toggle('single',!twoCol);
  btnMode.setAttribute('aria-pressed',String(twoCol));
  btnMode.textContent=twoCol?'สลับเป็น 1 หน้า':'สลับเป็น 2 หน้าคู่';
  const nums=twoCol&&page<doc.numPages?[page,page+1]:[page];
  info.textContent=nums.length===2?`หน้า ${nums[0]}–${nums[1]} / ${doc.numPages}`:`หน้า ${nums[0]} / ${doc.numPages}`;
  btnPrev.disabled=page<=1;btnNext.disabled=nums[nums.length-1]>=doc.numPages;
  const id=++drawId;
  spread.setAttribute('aria-busy','true');
  try {
    const pages=await Promise.all(nums.map(renderPage));
    if(id===drawId) spread.replaceChildren(...pages);
  } catch {
    if(id===drawId) spread.textContent='ไม่สามารถแสดงหน้านี้ได้ กรุณาเปิดไฟล์ PDF ในแท็บใหม่';
  } finally {
    if(id===drawId) spread.removeAttribute('aria-busy');
  }
}
btnPrev.onclick=()=>{page=Math.max(1,page-(twoCol?2:1));draw()};
btnNext.onclick=()=>{page=Math.min(doc.numPages,page+(twoCol?2:1));draw()};
btnMode.onclick=()=>{twoCol=!twoCol;draw()};
window.matchMedia('(max-width:760px)').addEventListener('change',e=>{twoCol=!e.matches;draw()});
doc=await pdfjsLib.getDocument(spread.dataset.pdf).promise;await draw();}
catch(e){document.getElementById('pdf-info').textContent='กรุณาเปิดไฟล์ PDF';document.getElementById('pdf-mode').disabled=true;document.getElementById('pdf-spread').innerHTML='<div class="pdf-loading">ไม่สามารถโหลดตัวอ่าน PDF ได้ กรุณากด “เปิดไฟล์ PDF ในแท็บใหม่” ด้านล่าง</div>';}
