/* طبقة البيانات: كل قراءة تمر بسياسات RLS، وكل كتابة عبر إجراء في القاعدة */
window.makeApi = function (sb, me) {
  'use strict';
  const MSG = {
    not_allowed: 'لا تملك صلاحية هذا الإجراء.', visit_is_final: 'الزيارة معتمدة ومقفلة. تعيد القيادة فتحها عند الحاجة.', missing_scores: 'لم تكتمل درجات البنود.',
    missing_visit_details: 'أكمل المادة والصف قبل الاعتماد.', visit_date_in_future: 'تاريخ الزيارة في المستقبل.', too_many_goals: 'بلغت الخطة الحد الأقصى من الأهداف.',
    goal_locked: 'لا يُحذف هدف اعتمدته القيادة أو أضافته مشرفة أخرى.', supervisor_required: 'أسند المعلمة إلى مشرفة أولًا.', measurement_required: 'تُعد الشهادة بعد اعتماد القياس البعدي.',
    supervisor_first: 'يلزم اعتماد المشرفة أولًا.', certificate_closed: 'صدرت هذه الشهادة من قبل.', not_an_active_supervisor: 'هذا الحساب ليس لمشرفة مفعّلة.',
    cannot_remove_own_admin: 'لا يمكنك إزالة إدارة النظام عن حسابك أو إيقافه.', reason_required: 'اكتب سبب إعادة الفتح.', not_a_new_draft: 'لا تُحذف زيارة سبق اعتمادها.', visit_not_final: 'اعتمد الزيارة أولًا.',
    staff_email: 'هذا البريد مسجل لشخص آخر.', teachers_email: 'هذا البريد مسجل لمعلمة أخرى.', subjects_name_key: 'هذه المادة موجودة.', teaching_check: 'أحد الصفوف لا يناسب المرحلة.', email_check: 'صيغة البريد غير صحيحة.'
  };
  const net = e => !e?.code && /fetch|network|load failed/i.test(String(e?.message || e));
  const msg = e => { if (net(e)) return 'تعذر الاتصال. تحقق من الإنترنت ثم أعد المحاولة.'; const t = String(e?.message || ''); for (const k in MSG) if (t.includes(k)) return MSG[k]; if (/JWT|token/i.test(t)) return 'انتهت الجلسة. سجّل الدخول من جديد.'; return 'لم يكتمل الإجراء. أعد المحاولة.'; };
  const rpc = async (f, a) => { const { data, error } = await sb.rpc(f, a); if (error) throw error; return data; };
  const all = async (t, order = 'id') => { const out = []; for (let i = 0; ; i += 1000) { let q = sb.from(t).select('*'); for (const o of order.split(',')) q = q.order(o); const { data, error } = await q.range(i, i + 999); if (error) throw error; out.push(...data); if (data.length < 1000) return out; } };
  const by = (a, k = 'id') => Object.fromEntries(a.map(x => [x[k], x])), day = x => x ? String(x).slice(0, 10) : '';
  const SEG = { start: 'بداية الدرس', middle: 'منتصف الدرس', end: 'نهاية الدرس' }, SGR = Object.fromEntries(Object.entries(SEG).map(([a, b]) => [b, a]));
  const sees = me.see, vis = me.vis || me.tea;

  const visit = v => ({ id: v.id, _s: v.staff_id, by: v.staff_id, teacherId: v.teacher_id, no: v.visit_no, date: v.visited_on, type: v.kind === 'follow' ? '' : v.kind, status: v.final ? 'final' : 'draft', observer: v.observer_name,
    subject: v.subject, grade: v.grade ? v.stage + v.grade : '', section: v.section, lesson: v.lesson, period: v.period, inT: v.time_in, outT: v.time_out, segment: v.segments.map(x => SEG[x]).filter(Boolean),
    remarks: v.remarks, recs: v.recommendations, scores: v.scores, notes: v.notes, evidence: v.evidence, ack: v.ack });
  const goal = g => ({ id: g.id, _s: g.staff_id, teacherId: g.teacher_id, visitId: g.visit_id || '', item: g.item_code, action: g.action, support: g.support, base: g.baseline, target: g.target, due: g.due_on, from: day(g.created_at), status: g.status, ok: !!g.approved_at });
  const cert = c => ({ id: c.id, _s: c.staff_id, teacherId: c.teacher_id, type: c.kind, supOk: !!c.supervisor_ok_at, leadOk: !!c.leader_ok_at, no: c.number, date: c.issued_on });

  async function reference() {
    const E = window.escHtml, [env, items, ind, map, ver] = await Promise.all([all('environments', 'sort'), all('items', 'sort'), all('indicators', 'sort'), all('item_indicators', 'item_code,indicator_code'), all('reference_versions')]);
    const v = ver.find(x => x.active)?.id, f = a => a.filter(x => x.version === v), M = {};
    f(map).forEach(x => (M[x.item_code] ??= []).push(x.indicator_code));
    return { ENV: f(env).map(e => ({ k: e.code, n: E(e.name), s: E(e.short_name), items: f(items).filter(i => i.environment === e.code).map(i => ({ id: i.code, t: E(i.body) })) })), IND: f(ind).map(x => [E(x.code), E(x.body)]), MAP0: M };
  }
  async function load() {
    const no = Promise.resolve([]), [set, subj, staff, ss, teachers, teaching, asg, visits, goals, certs] = await Promise.all([
      all('settings'), all('subjects', 'created_at'), me.tea ? no : all('staff', 'created_at'), me.tea ? no : all('staff_subjects', 'staff_id,subject_id'), all('teachers'), all('teaching', 'teacher_id,subject_id,stage,grade'), me.tea ? no : all('assignments'),
      vis ? all('visits_full') : no, vis ? all('goals') : no, vis ? all('certificates') : no]);
    const sn = by(subj), s = set[0] || {}, S = { teachers: {}, visits: {}, goals: {}, certs: {}, supervisors: {}, staff: {}, settings: {} };
    S.settings.main = { school: s.school_name, weeks: [0, ...s.follow_up_weeks], cycle: s.cycle_weeks, maxGoals: s.max_goals, mfa: s.require_mfa, subjects: subj.map(x => ({ id: x.id, name: x.name, stages: x.stages, off: !x.active })) };
    staff.forEach(x => { const o = { id: x.id, name: x.full_name, email: x.email || '', role: x.role || '', admin: x.is_admin, noPrint: !x.can_print, active: x.active, linked: !!x.user_id, sids: ss.filter(y => y.staff_id === x.id).map(y => y.subject_id) }; o.subjects = o.sids.map(i => sn[i]?.name).filter(Boolean); S.staff[x.id] = o; if (x.role === 'supervisor') S.supervisors[x.id] = o; });
    teachers.forEach(x => { S.teachers[x.id] = { id: x.id, name: x.full_name, email: x.email || '', linked: !!x.user_id, archived: !x.active, tch: [], subjects: [], grades: [], sup: [] }; });
    teaching.forEach(x => { const t = S.teachers[x.teacher_id]; if (!t) return; const g = x.stage + x.grade, nm = sn[x.subject_id]?.name; t.tch.push({ s: x.subject_id, g }); if (nm && !t.subjects.includes(nm)) t.subjects.push(nm); if (!t.grades.includes(g)) t.grades.push(g); });
    const O = 'pms'; Object.values(S.teachers).forEach(t => t.grades.sort((a, b) => O.indexOf(a[0]) - O.indexOf(b[0]) || a[1] - b[1]));
    asg.forEach(x => { if (!x.ended_at) S.teachers[x.teacher_id]?.sup.push(x.staff_id); });
    visits.forEach(v => { S.visits[v.id] = visit(v); }); goals.forEach(g => { S.goals[g.id] = goal(g); }); certs.forEach(c => { S.certs[c.id] = cert(c); });
    return S;
  }
  /* مسودة الزيارة تبقى في الجهاز حتى تؤكد القاعدة حفظها، فلا تضيع عند انقطاع الاتصال */
  const PK = 'draft:' + me.id + ':', keep = o => { try { localStorage.setItem(PK + o.id, JSON.stringify(o)); } catch (e) { /* التخزين المحلي غير متاح */ } }, drop = id => { try { localStorage.removeItem(PK + id); } catch (e) { /* لا شيء */ } };
  const pending = () => { const r = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PK)) r.push(JSON.parse(localStorage.getItem(k))); } } catch (e) { /* لا شيء */ } return r; };
  const saveVisit = async o => { keep(o); await rpc('save_visit', { d: { id: o.id, teacher: o.teacherId, kind: o.type || 'follow', date: o.date, subject: o.subject, grade: o.grade, section: o.section, lesson: o.lesson, period: o.period, time_in: o.inT, time_out: o.outT, segments: (o.segment || []).map(x => SGR[x]).filter(Boolean), remarks: o.remarks, recommendations: o.recs, scores: o.scores, notes: o.notes, evidence: o.evidence } }); drop(o.id); };
  return {
    msg, net, rpc, all, load, reference, pending, drop, saveVisit,
    saveGoal: g => rpc('save_goal', { d: { id: g.id, teacher: g.teacherId, visit: g.visitId, item: g.item, action: g.action, support: g.support, base: +g.base, target: +g.target, due: g.due, status: g.status } }),
    saveTeachers: L => rpc('save_teachers', { list: L.map(t => ({ id: t.id, name: t.name, email: t.email || '', active: !t.archived, teaching: t.tch, ...(t.sup ? { sup: t.sup } : {}) })) }),
    saveStaff: x => rpc('save_staff', { d: { id: x.id, name: x.name, email: x.email || '', role: x.role || '', is_admin: !!x.admin, can_print: !x.noPrint, active: x.active !== false, subjects: x.sids || [] } }),
    saveSubject: x => rpc('save_subject', { d: { id: x.id, name: x.name, stages: x.stages, active: !x.off, staff: x.staff || '' } }),
    saveSettings: s => rpc('save_settings', { d: { school: s.school, cycle: s.cycle, goals: s.maxGoals, mfa: s.mfa, weeks: s.weeks.slice(1) } }),
    log: async () => { const q = async t => { const { data, error } = await sb.from(t).select('*').order('id', { ascending: false }).limit(150); if (error) throw error; return data; }; return { print: await q('print_log'), audit: await q('audit_log') }; }
  };
};
