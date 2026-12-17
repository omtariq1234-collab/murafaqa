/* الإقلاع: المدخل الترحيبي، ثم الدخول، ثم التحقق بخطوتين، ثم المنصة */
(() => {
  'use strict';
  const $ = s => document.querySelector(s), C = window.APP_CONFIG || {}, E = window.escHtml = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const box = $('#auth'), ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
  document.documentElement.dataset.skin = ls('skin') === 'blue' ? 'blue' : 'plum';

  /* المدخل الترحيبي في إطار مستقل */
  let gate = null;
  const inert = x => { for (const q of ['header', '#main', '#auth']) if ($(q)) $(q).inert = x; };
  window.openGate = () => { if (gate) return; gate = document.createElement('div'); gate.id = 'gate'; const f = document.createElement('iframe'); f.src = document.documentElement.dataset.skin === 'plum' ? 'landing.html' : 'landing-blue.html'; f.title = 'الواجهة الترحيبية لمنصة متابعة أداء المعلمات'; gate.append(f); document.body.append(gate); inert(true); f.onload = () => f.focus(); gate.t = setTimeout(() => closeGate(), 8000); };
  const closeGate = h => { if (!gate) return; const x = gate; gate = null; clearTimeout(x.t); inert(false); x.classList.add('off'); setTimeout(() => x.remove(), 500); if (h !== undefined) { ls('intro', '1'); if (/^[a-z-]+$/.test(h)) location.hash = h; } (box.hidden ? $('#app') : box.querySelector('input,button'))?.focus({ preventScroll: true }); };
  addEventListener('message', e => { if (!gate || e.source !== gate.firstChild.contentWindow || e.origin !== location.origin) return; if (e.data?.murafaqa === 'ready') clearTimeout(gate.t); if (e.data?.murafaqa === 'enter') closeGate(String(e.data.go || '')); });

  const card = (t, b) => { document.body.classList.add('out'); box.hidden = false; box.innerHTML = `<div class="lp"><img class="lph" src="assets/school-ar.jpg" alt="مبنى مدارس قدرات الأجيال العالمية" width="900" height="1600"><div class="lf"><div class="lfi"><img class="llg" src="assets/logo.svg" alt="شعار مدارس قدرات الأجيال العالمية" width="746" height="280"><h1>${t}</h1>${b}<p class="lerr" id="lerr" role="alert"></p></div></div></div>`; const i = box.querySelector('input'); if (i && matchMedia('(pointer:fine)').matches && !gate) i.focus(); };
  const err = t => { const e = $('#lerr'); if (e) e.textContent = t; };
  const onForm = fn => { box.querySelector('form').onsubmit = async e => { e.preventDefault(); const b = e.target.querySelector('.pri'), t = b.textContent; err(''); b.disabled = true; b.textContent = 'لحظة…'; try { await fn(Object.fromEntries(new FormData(e.target))); } catch (x) { err(x.say || authMsg(x)); } if (b.isConnected) { b.disabled = false; b.textContent = t; } }; };
  const authMsg = e => { const t = String(e?.message || '') + ' ' + (e?.code || ''); if (/fetch|network|load failed/i.test(t)) return 'تعذر الاتصال. تحقق من الإنترنت ثم أعد المحاولة.'; if (/not_listed|signup|not authorized/i.test(t)) return 'هذا البريد غير مسجل في المنصة. راجع مدير النظام.'; if (/rate|seconds|too many/i.test(t)) return 'محاولات كثيرة. انتظر دقيقة ثم أعد المحاولة.'; if (/invalid login|credentials/i.test(t)) return 'البريد أو كلمة المرور غير صحيحة.'; if (/expired|invalid|otp|token/i.test(t)) return 'الرمز غير صحيح أو انتهت مدته. اطلب رمزًا جديدًا.'; return 'لم يكتمل الدخول. أعد المحاولة.'; };
  const say = t => Object.assign(Error(t), { say: t }), chk = r => { if (r.error) throw r.error; return r.data; };

  if (!/^https?:\/\//.test(C.url || '') || !C.key) { card('المنصة غير مربوطة بقاعدة البيانات', '<p>أضف عنوان مشروع Supabase والمفتاح العام في الملف <bdi dir="ltr">js/config.js</bdi>، كما في دليل التركيب.</p>'); return; }
  const sb = window.supabase.createClient(C.url, C.key, { auth: { flowType: 'pkce' } });

  const CODE = (id, l) => `<label>${l}<input id="${id}" name="code" inputmode="numeric" autocomplete="one-time-code" spellcheck="false" pattern="[0-9٠-٩]{6,8}" maxlength="8" required dir="ltr" class="code"></label>`;
  const num = x => String(x).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim();
  function login() {
    const pw = C.login === 'password';
    card('تسجيل الدخول', `<p>ادخل ببريدك المسجل لدى إدارة المدرسة.</p><form novalidate><label>البريد الإلكتروني<input id="l-e" name="email" type="email" autocomplete="username" spellcheck="false" required dir="ltr"></label>${pw ? '<label>كلمة المرور<input id="l-p" name="password" type="password" autocomplete="current-password" required dir="ltr"></label>' : ''}<button class="pri">${pw ? 'دخول' : 'إرسال رمز الدخول'}</button></form>`);
    onForm(async f => { const email = f.email.trim().toLowerCase(); if (!/^\S+@\S+\.\S+$/.test(email)) throw say('اكتب بريدًا صحيحًا.'); if (pw) { if (!f.password) throw say('اكتب كلمة المرور.'); chk(await sb.auth.signInWithPassword({ email, password: f.password })); return enter(); } chk(await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: location.origin + location.pathname } })); code(email); });
  }
  function code(email) {
    card('أدخل الرمز', `<p>أرسلنا رمز الدخول إلى <bdi dir="ltr">${E(email)}</bdi>. إذا لم يصل فافحص البريد غير المرغوب فيه.</p><form novalidate>${CODE('l-c', 'الرمز')}<button class="pri">دخول</button><button type="button" class="lnk" id="back">تغيير البريد أو طلب رمز جديد</button></form>`);
    $('#back').onclick = login; onForm(async f => { if (num(f.code).length < 6) throw say('اكتب الرمز كاملًا.'); chk(await sb.auth.verifyOtp({ email, token: num(f.code), type: 'email' })); await enter(); });
  }
  /* التحقق بخطوتين: تسجيل الجهاز أول مرة، ثم رمز عند كل دخول */
  async function mfa() {
    const f = chk(await sb.auth.mfa.listFactors()), ok = f.totp.find(x => x.status === 'verified');
    const verify = async (factorId, c) => { if (num(c).length !== 6) throw say('اكتب ستة أرقام.'); chk(await sb.auth.mfa.challengeAndVerify({ factorId, code: num(c) })); await enter(); };
    if (ok) { card('التحقق بخطوتين', `<p>افتح تطبيق المصادقة في جوالك واكتب الرمز الظاهر لهذه المنصة.</p><form novalidate>${CODE('l-m', 'رمز التطبيق')}<button class="pri">تحقق</button><button type="button" class="lnk" id="out">تسجيل الخروج</button></form>`); $('#out').onclick = out; return onForm(x => verify(ok.id, x.code)); }
    for (const x of f.all.filter(x => x.status !== 'verified')) await sb.auth.mfa.unenroll({ factorId: x.id });
    const e = chk(await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'murafaqa-' + Date.now() }));
    card('فعّل التحقق بخطوتين', `<p>حسابك يطّلع على بيانات حساسة، لذلك يلزمه تطبيق مصادقة مثل Google Authenticator. امسح الرمز بالتطبيق، ثم اكتب الأرقام الستة.</p><img class="qr" alt="رمز QR لتطبيق المصادقة" width="190" height="190"><details><summary>لا أستطيع مسح الرمز</summary><p>أدخل هذا المفتاح في التطبيق: <bdi dir="ltr" class="pre">${E(e.totp.secret)}</bdi></p></details><form novalidate>${CODE('l-m', 'رمز التطبيق')}<button class="pri">تفعيل ودخول</button><button type="button" class="lnk" id="out">تسجيل الخروج</button></form>`);
    box.querySelector('.qr').src = e.totp.qr_code; $('#out').onclick = out; onForm(x => verify(e.id, x.code));
  }
  const out = async () => { await sb.auth.signOut({ scope: 'local' }); location.hash = ''; location.reload(); };

  async function enter() {
    const w = chk(await sb.rpc('whoami'));
    if (!w) { card('لا توجد صلاحية لهذا الحساب', '<p>بريدك غير مسجل في المنصة أو أوقف حسابه. راجع مدير النظام.</p><button class="pri" id="out">الدخول ببريد آخر</button>'); $('#out').onclick = out; return; }
    if (w.mfa) { const a = chk(await sb.auth.mfa.getAuthenticatorAssuranceLevel()); if (a.currentLevel !== 'aal2') return mfa(); }
    const me = { id: w.id, name: w.name, role: w.role, lead: w.role === 'leader', sup: w.role === 'supervisor', tea: w.role === 'teacher', adm: w.admin, print: w.print }; me.see = me.lead || me.adm; me.vis = me.lead || me.sup;
    card('جارٍ فتح المنصة…', ''); const api = window.makeApi(sb, me), [ref, S] = await Promise.all([api.reference(), api.load()]);
    if (!me.lead && !me.sup && !me.tea && !me.adm) { card('لم يُحدد دورك بعد', '<p>حسابك مسجل، لكن مدير النظام لم يحدد دورك. تواصل معه ثم أعد الدخول.</p><button class="pri" id="out">تسجيل الخروج</button>'); $('#out').onclick = out; return; }
    box.hidden = true; box.textContent = ''; document.body.classList.remove('out');
    window.startApp(ref, api, me, S, { out, password: C.login === 'password' ? async p => chk(await sb.auth.updateUser({ password: p })) : null });
    let t = Date.now(); for (const k of ['pointerdown', 'keydown', 'scroll']) addEventListener(k, () => { t = Date.now(); }, { passive: true, capture: true });
    setInterval(() => { if (Date.now() - t > 8 * 3600000 && !api.pending().length) out(); }, 60000);
    sb.auth.onAuthStateChange(e => { if (e === 'SIGNED_OUT') location.reload(); });
  }
  (async () => {
    if (!ls('intro') && /^(#overview)?$/.test(location.hash)) window.openGate();
    try { const { data } = await sb.auth.getSession(); if (data.session) await enter(); else login(); }
    catch (e) { if (/JWT|session|refresh/i.test(String(e?.message))) { await sb.auth.signOut({ scope: 'local' }); return login(); } card('تعذر فتح المنصة', `<p>${E(authMsg(e))}</p><button class="pri" id="again">إعادة المحاولة</button>`); $('#again').onclick = () => location.reload(); }
  })();
})();
