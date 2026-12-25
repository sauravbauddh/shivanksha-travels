'use client';

import { useState, type FormEvent } from 'react';
import { waLink } from '@/config/site';
import type { Lang } from '@/content/types';
import { WaIcon } from './icons';

const t = (lang: Lang, hi: string, en: string) => (lang === 'hi' ? hi : en);

/** Builds a WhatsApp message from the answers. Nothing is stored or sent to our server. */
export function ContactForm({ lang, options }: { lang: Lang; options: { value: string; label: string }[] }) {
  const [f, setF] = useState({ name: '', city: '', pkg: options[0]?.value ?? 'other', when: '', ppl: '2', note: '' });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const yatra = options.find((o) => o.value === f.pkg)?.label ?? t(lang, 'अभी तय नहीं', 'Not decided yet');
    const lines = [
      t(lang, 'नमस्ते शिवांक्षा ट्रेवल्स,', 'Namaste Shivanksha Travels,'),
      f.name && `${t(lang, 'नाम', 'Name')}: ${f.name}`,
      f.city && `${t(lang, 'शहर', 'City')}: ${f.city}`,
      `${t(lang, 'यात्रा', 'Yatra')}: ${yatra}`,
      f.when && `${t(lang, 'कब', 'When')}: ${f.when}`,
      f.ppl && `${t(lang, 'लोग', 'People')}: ${f.ppl}`,
      f.note && `${t(lang, 'नोट', 'Note')}: ${f.note}`,
    ].filter(Boolean);
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
  };

  return (
    <form className="card" id="cform" onSubmit={submit}>
      <h2 className="full" style={{ fontSize: 28 }}>
        {t(lang, 'अपनी यात्रा बताइए', 'Tell us about your yatra')}
      </h2>
      <label>
        {t(lang, 'आपका नाम', 'Your name')}
        <input value={f.name} onChange={set('name')} autoComplete="name" />
      </label>
      <label>
        {t(lang, 'शहर', 'City')}
        <input value={f.city} onChange={set('city')} autoComplete="address-level2" />
      </label>
      <label className="full">
        {t(lang, 'कौन सी यात्रा', 'Which yatra')}
        <select value={f.pkg} onChange={set('pkg')}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
          <option value="other">{t(lang, 'अभी तय नहीं', 'Not decided yet')}</option>
        </select>
      </label>
      <label>
        {t(lang, 'कब जाना है', 'When')}
        <input type="month" value={f.when} onChange={set('when')} />
      </label>
      <label>
        {t(lang, 'कितने लोग', 'How many people')}
        <input type="number" min={1} max={60} inputMode="numeric" value={f.ppl} onChange={set('ppl')} />
      </label>
      <label className="full">
        {t(lang, 'कुछ और बताना हो (बुज़ुर्ग, बच्चे, हेलिकॉप्टर)', 'Anything else (elders, children, helicopter)')}
        <textarea rows={3} value={f.note} onChange={set('note')} />
      </label>
      <button className="btn b-wa full" type="submit">
        <WaIcon />
        {t(lang, 'WhatsApp पर संदेश भेजें', 'Send on WhatsApp')}
      </button>
      <p className="full" style={{ fontSize: 13, color: 'var(--mut)' }}>
        {t(lang, 'यह फ़ॉर्म कुछ भी सेव नहीं करता। बटन दबाने पर आपका WhatsApp खुलता है और संदेश आप ख़ुद भेजते हैं।', 'This form saves nothing. The button opens your WhatsApp and you send the message yourself.')}
      </p>
    </form>
  );
}
