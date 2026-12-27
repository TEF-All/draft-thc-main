/* เมนูหลักทุกหน้า: ปุ่มเมนูบนจอเล็ก และเมนูย่อย "กฎกติกา 2570" */
(() => {
const menuButton = document.querySelector('.home-menu');
const menu = document.getElementById('home-nav');
const drop = menu.querySelector('.nav-drop');
const dropButton = drop.querySelector('button');
const wide = window.matchMedia('(min-width:901px)');
let closing;

const setDrop = open => {
  clearTimeout(closing);
  drop.classList.toggle('open', open);
  dropButton.setAttribute('aria-expanded', String(open));
};
const setMenu = open => {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
  setDrop(open && dropButton.hasAttribute('aria-current'));   // อยู่หน้ากฎกติกา ให้เห็นเมนูย่อยเลย
};
const hovering = e => e.pointerType === 'mouse' && wide.matches;

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));

drop.addEventListener('pointerenter', e => { if (hovering(e)) setDrop(true); });
drop.addEventListener('pointerleave', e => { if (hovering(e)) closing = setTimeout(setDrop, 150, false); });
/* ชี้เมาส์แล้วเปิดอยู่ คลิกซ้ำต้องไม่ปิด ส่วนแตะหรือกดคีย์บอร์ดให้สลับเปิดปิด */
dropButton.addEventListener('click', e => setDrop(hovering(e) || !drop.classList.contains('open')));
drop.addEventListener('focusout', e => { if (wide.matches && e.relatedTarget && !drop.contains(e.relatedTarget)) setDrop(false); });
document.addEventListener('pointerdown', e => { if (wide.matches && !drop.contains(e.target)) setDrop(false); });
wide.addEventListener('change', () => setMenu(false));

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (wide.matches && drop.classList.contains('open')) {
    if (drop.contains(document.activeElement)) dropButton.focus();
    setDrop(false);
  } else if (menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});
})();
