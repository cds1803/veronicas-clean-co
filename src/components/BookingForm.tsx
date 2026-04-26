'use client'

import { useState } from 'react'

type FormData = {
  name: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  address: string
  message: string
}

const initialState: FormData = {
  name: '', email: '', phone: '',
  service: '', date: '', time: '',
  address: '', message: ''
}

export default function BookingForm() {
  const [form, setForm] = useState<FormData>(initialState)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      setForm(initialState)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="booking" className="booking">
      <div className="booking-inner">
        <div className="booking-header">
          <div className="section-eyebrow">— Ready to book?</div>
          <h2 className="section-title">Schedule your clean</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Full name</label>
              <input id="name" name="name" type="text" placeholder="Jane Smith"
                value={form.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" placeholder="jane@email.com"
                value={form.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone number</label>
              <input id="phone" name="phone" type="tel" placeholder="(201) 555-0100"
                value={form.phone} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label htmlFor="service">Service type</label>
              <select id="service" name="service" value={form.service} onChange={handleChange} required>
                <option value="">Select a service…</option>
                <option value="Standard Clean">Standard Clean — from $120</option>
                <option value="Deep Clean">Deep Clean — from $200</option>
                <option value="Move In / Out">Move In / Out — from $250</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">Preferred date</label>
              <input id="date" name="date" type="date"
                value={form.date} onChange={handleChange} required
                min={new Date().toISOString().split('T')[0]} />
            </div>

            <div className="form-group">
              <label htmlFor="time">Preferred time</label>
              <select id="time" name="time" value={form.time} onChange={handleChange} required>
                <option value="">Select a time…</option>
                <option value="8:00 AM">8:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
              </select>
            </div>

            <div className="form-group full">
              <label htmlFor="address">Home address</label>
              <input id="address" name="address" type="text"
                placeholder="123 Main St, Hackensack, NJ"
                value={form.address} onChange={handleChange} required />
            </div>

            <div className="form-group full">
              <label htmlFor="message">Anything we should know? (optional)</label>
              <textarea id="message" name="message"
                placeholder="Pets, special instructions, areas to focus on…"
                value={form.message} onChange={handleChange} />
            </div>
          </div>

          <div className="form-submit">
            <button type="submit" className="btn-primary" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending…' : 'Request booking'}
            </button>
            <span className="form-note">We&apos;ll confirm within 24 hours</span>
          </div>
        </form>

        {status === 'success' && (
          <div className="success-msg">
            ✓ Booking request sent! Veronica will be in touch within 24 hours to confirm.
          </div>
        )}
        {status === 'error' && (
          <div className="error-msg">
            Something went wrong. Please try again or call directly.
          </div>
        )}
      </div>
    </section>
  )
}