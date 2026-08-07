import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageSquare, Headphones, BookOpen } from 'lucide-react'
import Layout from '../components/Layout'

const channels = [
  {
    icon: MessageSquare,
    title: 'Live Chat',
    desc: 'Chat with our support team in real time.',
    cta: 'Start Chat',
    available: true,
  },
  {
    icon: Mail,
    title: 'Email Support',
    desc: 'We reply within 24 hours on business days.',
    cta: 'support@hireiq.ai',
    available: true,
  },
  {
    icon: Headphones,
    title: 'Phone Support',
    desc: 'Speak to a specialist for complex issues.',
    cta: '+1 (800) 555-HIRE',
    available: false,
  },
  {
    icon: BookOpen,
    title: 'Documentation',
    desc: 'Browse guides, tutorials, and API docs.',
    cta: 'Open Docs',
    available: true,
  },
]

const offices = [
  { city: 'San Francisco', address: '100 Market Street, Suite 600, SF, CA 94105', phone: '+1 (415) 555-0100' },
  { city: 'New York', address: '350 Fifth Avenue, Floor 24, New York, NY 10118', phone: '+1 (212) 555-0200' },
  { city: 'London', address: '1 Canada Square, Canary Wharf, London E14 5AB', phone: '+44 20 5555 0300' },
]

const topics = [
  'General Inquiry', 'Product Demo', 'Enterprise Sales', 'Technical Support',
  'Billing & Pricing', 'Partnership', 'Press & Media', 'Other',
]

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', company: '',
    topic: '', message: '', subscribe: false,
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const update = (field: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.firstName || !form.email || !form.message) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1400)
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Whether you're exploring HireIQ or need expert help, we're here for you.
          </p>
        </div>

        {/* Support channels */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {channels.map(({ icon: Icon, title, desc, cta, available }) => (
            <div key={title} className="bg-card border border-border rounded-xl p-5 text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1">{title}</h3>
              <p className="text-xs text-muted-foreground mb-3">{desc}</p>
              <button className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                available
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}>
                {cta}
              </button>
              {!available && <p className="text-xs text-muted-foreground mt-1">Pro plan only</p>}
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-success/10 border border-success/20 rounded-2xl p-10 text-center">
                <CheckCircle className="w-14 h-14 text-success mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-foreground mb-2">Message Sent!</h2>
                <p className="text-muted-foreground text-base mb-6">
                  Thanks for reaching out. Our team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ firstName: '', lastName: '', email: '', company: '', topic: '', message: '', subscribe: false }) }}
                  className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-2xl p-8">
                <h2 className="text-xl font-bold text-foreground mb-6">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        First Name <span className="text-destructive">*</span>
                      </label>
                      <input type="text" placeholder="Jane" value={form.firstName}
                        onChange={(e) => update('firstName', e.target.value)}
                        className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Last Name</label>
                      <input type="text" placeholder="Doe" value={form.lastName}
                        onChange={(e) => update('lastName', e.target.value)}
                        className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Work Email <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input type="email" placeholder="jane@company.com" value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Company</label>
                    <input type="text" placeholder="Acme Corp" value={form.company}
                      onChange={(e) => update('company', e.target.value)}
                      className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Topic</label>
                    <select value={form.topic} onChange={(e) => update('topic', e.target.value)}
                      className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm">
                      <option value="">Select a topic…</option>
                      {topics.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Message <span className="text-destructive">*</span>
                    </label>
                    <textarea rows={5} placeholder="Tell us how we can help you…" value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm resize-none" />
                    <p className="text-xs text-muted-foreground mt-1 text-right">{form.message.length}/500</p>
                  </div>

                  <div className="flex items-start gap-2">
                    <input id="subscribe" type="checkbox" checked={form.subscribe}
                      onChange={(e) => update('subscribe', e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-input accent-primary" />
                    <label htmlFor="subscribe" className="text-sm text-muted-foreground">
                      Subscribe to product updates and hiring insights newsletter
                    </label>
                  </div>

                  <button type="submit" disabled={loading}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                    {loading ? 'Sending…' : <><Send className="w-4 h-4" />Send Message</>}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hours */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" /> Support Hours
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday – Friday</span>
                  <span className="text-foreground font-medium">9 AM – 6 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="text-foreground font-medium">10 AM – 4 PM EST</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="text-muted-foreground">Closed</span>
                </div>
              </div>
            </div>

            {/* Offices */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> Our Offices
              </h3>
              <div className="space-y-5">
                {offices.map(({ city, address, phone }) => (
                  <div key={city}>
                    <p className="text-sm font-semibold text-foreground mb-1">{city}</p>
                    <div className="flex items-start gap-2 text-xs text-muted-foreground mb-1">
                      <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />{address}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Phone className="w-3.5 h-3.5 shrink-0" />{phone}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Quick Links</h3>
              {['Help Center', 'API Documentation', 'Status Page', 'Release Notes', 'Community Forum'].map((link) => (
                <button key={link} className="block w-full text-left text-sm text-primary hover:underline py-1">
                  → {link}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
