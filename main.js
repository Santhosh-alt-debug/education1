document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const mm = document.querySelector('.mobile-menu');
  if (burger && mm) burger.addEventListener('click', () => mm.classList.toggle('open'));

  document.querySelectorAll('.fitem .fq').forEach(q => {
    q.addEventListener('click', () => {
      const it = q.closest('.fitem');
      const open = it.classList.contains('open');
      document.querySelectorAll('.fitem.open').forEach(x => {
        x.classList.remove('open');
        x.querySelector('.pm').textContent = '+';
      });
      if (!open) { it.classList.add('open'); q.querySelector('.pm').textContent = '−'; }
    });
  });

  window.showToast = (msg, type='success') => {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className='toast'; document.body.appendChild(t); }
    t.textContent = msg; t.dataset.type = type; t.classList.add('show');
    clearTimeout(t._x); t._x = setTimeout(() => t.classList.remove('show'), 2800);
  };

  const NAME = /^[A-Za-z\s]{1,16}$/;
  function err(input, msg) {
    const g = input.closest('.fld, .afld'); if (!g) return;
    let e = g.querySelector('.ferr');
    if (!e) { e = document.createElement('span'); e.className='ferr'; g.appendChild(e); }
    e.textContent = msg || ''; g.classList.toggle('bad', !!msg);
  }
  function check(i) {
    const v = i.value.trim(), t = i.dataset.v;
    if (i.required && !v) return err(i,'This field is required'), false;
    if (t==='name' && v && !NAME.test(v)) return err(i,'Letters only, max 16 characters'), false;
    if (t==='email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return err(i,'Enter a valid email'), false;
    if (t==='pass' && v && v.length<6) return err(i,'Minimum 6 characters'), false;
    if (t==='confirm') { const p=document.querySelector('[data-v=pass]'); if (p && v!==p.value) return err(i,'Passwords do not match'), false; }
    err(i,''); return true;
  }
  document.querySelectorAll('form[data-form]').forEach(f => {
    f.querySelectorAll('[data-v]').forEach(i => i.addEventListener('blur', () => check(i)));
    f.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      f.querySelectorAll('[data-v]').forEach(i => { if (!check(i)) ok = false; });
      if (ok) {
        showToast(f.dataset.msg || 'Success!');
        if (f.dataset.go) setTimeout(() => location.href = f.dataset.go, 700); else f.reset();
      } else showToast('Please fix the errors in the form','error');
    });
  });

  document.querySelectorAll('.eye').forEach(b => b.addEventListener('click', () => {
    const i = b.parentElement.querySelector('input');
    i.type = i.type === 'password' ? 'text' : 'password';
  }));

  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('on')); t.classList.add('on');
    const f = t.dataset.f;
    document.querySelectorAll('.crs[data-s]').forEach(c => c.style.display = (f==='all'||c.dataset.s===f)?'':'none');
  }));
  const cs = document.querySelector('#csearch');
  if (cs) cs.addEventListener('input', () => {
    const q = cs.value.toLowerCase();
    document.querySelectorAll('.crs').forEach(c => c.style.display = (c.dataset.n||'').toLowerCase().includes(q)?'':'none');
  });
});
