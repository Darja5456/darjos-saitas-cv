import { useState } from 'react';
import { useLang } from '../../i18n/LangContext';
import './Contact.css';

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const f = c.form;

  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="contact">
      <section className="contact-header">
        <p className="contact-eyebrow">{c.eyebrow}</p>
        <h1>
          <span className="contact-script">{c.script}</span>
          <span className="contact-caps">{c.caps}</span>
        </h1>
      </section>

      <section className="contact-body">
        <div className="contact-info">
          <h2 className="info-title">{c.infoTitle}</h2>
          <div className="info-block">
            <span className="info-label">{c.instagram}</span>
            <a href="https://www.instagram.com/viona.il/" target="_blank" rel="noreferrer" className="info-value">@viona.il</a>
          </div>
          <div className="info-block">
            <span className="info-label">{c.telegram}</span>
            <a href="tel:+370000000000" className="info-value">+370 000 000 00</a>
          </div>
          <div className="info-block">
            <span className="info-label">{c.city}</span>
            <span className="info-value">{c.cityVal}</span>
          </div>
          <div className="info-block">
            <span className="info-label">{c.hours}</span>
            <span className="info-value">{c.hoursVal}</span>
          </div>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="form-success">
              <span className="success-script">{c.successScript}</span>
              <p>{c.successMsg}</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="name">{f.name}</label>
                  <input id="name" name="name" type="text" required
                    value={form.name} onChange={handleChange} placeholder={f.namePh} />
                </div>
                <div className="form-field">
                  <label htmlFor="phone">{f.phone}</label>
                  <input id="phone" name="phone" type="tel" required
                    value={form.phone} onChange={handleChange} placeholder={f.phonePh} />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="service">{f.service}</label>
                <select id="service" name="service" value={form.service} onChange={handleChange}>
                  <option value="">{f.serviceDefault}</option>
                  {f.services.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="message">{f.msg}</label>
                <textarea id="message" name="message" rows={4}
                  value={form.message} onChange={handleChange} placeholder={f.msgPh} />
              </div>
              <button type="submit" className="btn-primary">{f.submit}</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}