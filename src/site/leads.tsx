/**
 * Leads: when a visitor wants a result (send a design, ask a price) we ask once for name + WhatsApp number,
 * and save it to Netlify Forms with a short tagline of what they looked at on the page.
 *
 * Any element with data-lead="<what they want>" is gated: the first time, the click is held, the form opens,
 * and after they submit the original action continues. Later clicks go straight through (and the new
 * action is saved again, at most a few times a session, so the tagline stays current).
 */
import { useEffect, useRef, useState } from 'react';

const SECTIONS: Record<string, string> = {
  design: '3D studio', gold: '24K gold & bars', creations: 'Our work', styles: 'New styles',
  collections: 'Collections', story: 'Our story', journal: 'Journal', why: 'Why us',
};
const LEAD_KEY = 'bg-lead', ACT_KEY = 'bg-activity', SENT_KEY = 'bg-lead-sent';

interface Activity { sections: string[]; viewed: string[]; studio: string; other: string[] }
const load = (): Activity => {
  try { const a = JSON.parse(sessionStorage.getItem(ACT_KEY) || ''); if (a && Array.isArray(a.sections)) return a; } catch { /* first visit */ }
  return { sections: [], viewed: [], studio: '', other: [] };
};
let act: Activity = load();
const save = () => { try { sessionStorage.setItem(ACT_KEY, JSON.stringify(act)); } catch { /* private mode */ } };
const push = (list: string[], v: string, max: number) => { const i = list.indexOf(v); if (i >= 0) list.splice(i, 1); list.push(v); while (list.length > max) list.shift(); };

/** Record what the visitor is doing. kind 'studio' keeps only the latest studio design. */
export function track(kind: 'viewed' | 'studio' | 'other', text: string) {
  if (!text) return;
  if (kind === 'studio') act.studio = text;
  else push(kind === 'viewed' ? act.viewed : act.other, text, 6);
  save();
}

/** One line for the lead: what they wanted, what they designed, what they opened, where they spent time. */
export function tagline(action: string) {
  const parts = [`Wants: ${action}`];
  if (act.studio) parts.push(`Studio: ${act.studio}`);
  if (act.other.length) parts.push(act.other.join(', '));
  if (act.viewed.length) parts.push(`Opened: ${act.viewed.join(', ')}`);
  if (act.sections.length) parts.push(`Looked at: ${act.sections.join(', ')}`);
  return parts.join(' | ').slice(0, 900);
}

export interface Lead { name: string; phone: string }
export const getLead = (): Lead | null => { try { const l = JSON.parse(localStorage.getItem(LEAD_KEY) || 'null'); return l && l.phone ? l : null; } catch { return null; } };

/** Indian mobile → "+91 98xxxxxxxx"; anything else that looks like a phone number is kept as typed. */
export function cleanPhone(raw: string): string | null {
  let d = raw.replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  if (d.length === 10 && /^[6-9]/.test(d)) return `+91 ${d}`;
  if (raw.trim().startsWith('+') && d.length >= 8 && d.length <= 15) return '+' + d;
  return null;
}

async function submit(lead: Lead, action: string) {
  const line = tagline(action);
  let sent: string[] = [];
  try { sent = JSON.parse(sessionStorage.getItem(SENT_KEY) || '[]'); } catch { /* none */ }
  if (sent.includes(line) || sent.length >= 6) return;
  const body = new URLSearchParams({
    'form-name': 'studio-lead', name: lead.name, phone: lead.phone, interest: line, action,
    page: location.href.split('#')[0], time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }), 'bot-field': '',
  });
  try {
    const r = await fetch('/__forms.html', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
    if (r.ok) { sent.push(line); sessionStorage.setItem(SENT_KEY, JSON.stringify(sent)); }
  } catch { /* offline or a host without forms: the WhatsApp step still carries their number */ }
}

/** Watches the page: sections seen, pictures opened, and gated clicks. Renders the name + number form. */
export function LeadCapture() {
  const [ask, setAsk] = useState<{ action: string; go: () => void } | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // sections the visitor actually spent a moment on
    const seen = new Map<string, number>();
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        const id = (e.target as HTMLElement).id;
        if (e.isIntersecting) seen.set(id, window.setTimeout(() => { if (SECTIONS[id] && !act.sections.includes(SECTIONS[id])) { act.sections.push(SECTIONS[id]); save(); } }, 2500));
        else { clearTimeout(seen.get(id)); seen.delete(id); }
      }
    }, { threshold: 0.35 });
    document.querySelectorAll('section[id]').forEach((s) => io.observe(s));
    const onView = (e: Event) => { const d = (e as CustomEvent).detail; if (d?.name) track('viewed', d.name); };
    window.addEventListener('bhavani:view', onView);

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-lead]');
      if (!el || el.dataset.leadPass === '1') return;
      const action = el.dataset.lead || 'WhatsApp';
      const lead = getLead();
      if (lead) { void submit(lead, action); return; }
      e.preventDefault(); e.stopPropagation();
      const go = () => {
        if (el instanceof HTMLAnchorElement) window.open(el.href, '_blank', 'noopener');
        else { el.dataset.leadPass = '1'; el.click(); delete el.dataset.leadPass; }
      };
      setErr(''); setAsk({ action, go });
    };
    document.addEventListener('click', onClick, true);
    return () => { io.disconnect(); window.removeEventListener('bhavani:view', onView); document.removeEventListener('click', onClick, true); };
  }, []);

  useEffect(() => { if (ask) setTimeout(() => nameRef.current?.focus(), 50); }, [ask]);

  if (!ask) return null;
  const done = (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim().replace(/\s+/g, ' ');
    const p = cleanPhone(phone);
    if (n.length < 2) { setErr('Please enter your name.'); return; }
    if (!p) { setErr('Please enter a 10-digit mobile number (WhatsApp).'); return; }
    const lead = { name: n.slice(0, 60), phone: p };
    try { localStorage.setItem(LEAD_KEY, JSON.stringify(lead)); } catch { /* private mode */ }
    void submit(lead, ask.action);
    const go = ask.go; setAsk(null); go();
  };
  return (
    <div className="lightbox lead-wrap" data-lenis-prevent onClick={() => setAsk(null)}>
      <form className="lead-card" onClick={(e) => e.stopPropagation()} onSubmit={done} name="studio-lead">
        <button type="button" className="lead-x" aria-label="Close" onClick={() => setAsk(null)}>×</button>
        <p className="kicker gold">One step</p>
        <h3>Where should we send your price?</h3>
        <p className="lead-sub">So our team can reply with the exact weight, today’s rate and making charges.</p>
        <label>Your name<input ref={nameRef} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} /></label>
        <label>WhatsApp number<input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="98xxxxxxxx" maxLength={16} /></label>
        {err && <p className="lead-err">{err}</p>}
        <button type="submit" className="btn-wa">Continue</button>
        <p className="lead-fine">Only Bhavani Gold sees this. We use it to reply about your design and prices, never shared, no spam.</p>
      </form>
    </div>
  );
}
