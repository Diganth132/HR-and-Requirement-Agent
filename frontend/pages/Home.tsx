import { Link } from 'react-router-dom'
import {
  Users, Zap, Brain, FileSearch, BarChart2, ShieldCheck,
  ArrowRight, CheckCircle, Star
} from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI Resume Analysis',
    desc: 'Automatically parse and evaluate resumes with advanced NLP to extract skills, experience, and qualifications.',
  },
  {
    icon: FileSearch,
    title: 'Smart Job Matching',
    desc: 'Match candidates to job openings using intelligent algorithms that rank by relevance, culture fit, and skills gap.',
  },
  {
    icon: Users,
    title: 'Candidate Scoring',
    desc: 'Rank and score applicants across multiple dimensions so recruiters focus on the best-fit candidates.',
  },
  {
    icon: Zap,
    title: 'Automated Interviews',
    desc: 'Schedule AI-driven screening interviews, generate question banks, and collect structured responses.',
  },
  {
    icon: BarChart2,
    title: 'Analytics Dashboard',
    desc: 'Track hiring funnel metrics, time-to-hire, offer acceptance rates and team performance in real time.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance Ready',
    desc: 'Built-in GDPR, EEOC, and audit trail support to keep your recruitment process compliant.',
  },
]

const stats = [
  { value: '12,000+', label: 'Candidates Screened' },
  { value: '98%', label: 'Accuracy Rate' },
  { value: '3x', label: 'Faster Hiring' },
  { value: '500+', label: 'Companies Trust Us' },
]

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'VP of Talent, TechCorp',
    text: 'HireIQ cut our time-to-hire by 60%. The AI matching is remarkably accurate and our team loves the interface.',
    rating: 5,
  },
  {
    name: 'James Okafor',
    role: 'HR Director, FinServe Ltd',
    text: 'The resume analysis alone saved us hundreds of hours. We can now focus on building relationships, not sifting through CVs.',
    rating: 5,
  },
  {
    name: 'Priya Nair',
    role: 'Recruitment Lead, HealthPlus',
    text: 'Incredible product. The candidate scoring dashboard gives us the clarity we need to make fast, confident decisions.',
    rating: 5,
  },
]

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-card via-background to-muted py-24 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            AI-Powered Recruitment Platform
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground leading-tight mb-6">
            Hire Smarter.<br />
            <span className="text-primary">Faster.</span> Better.
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            HireIQ automates resume screening, candidate scoring, job matching, and interview scheduling — 
            so your HR team can focus on what matters: people.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-base hover:bg-primary/90 transition-colors shadow-sm"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-3 bg-card border border-border text-foreground rounded-lg font-semibold text-base hover:bg-accent transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold text-primary-foreground">{s.value}</div>
              <div className="text-primary-foreground/70 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Everything You Need to Recruit Better</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A complete recruitment intelligence platform built for modern HR teams.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="w-11 h-11 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-muted/40">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Four simple steps from job posting to hire.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Post a Job', desc: 'Create a job listing and define required skills, experience, and qualifications.' },
              { step: '02', title: 'Collect Resumes', desc: 'Candidates apply or you upload bulk resumes — our AI parses them instantly.' },
              { step: '03', title: 'AI Screening', desc: 'Resumes are scored, matched to jobs, and ranked by fit automatically.' },
              { step: '04', title: 'Interview & Hire', desc: 'Schedule AI-assisted interviews and make data-backed hiring decisions.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-4xl font-black text-primary/20 mb-3">{step}</div>
                <h3 className="text-base font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Trusted by HR Teams Worldwide</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, text, rating }) => (
              <div key={name} className="bg-card border border-border rounded-xl p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">"{text}"</p>
                <div>
                  <p className="font-semibold text-foreground text-sm">{name}</p>
                  <p className="text-muted-foreground text-xs">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Transform Your Hiring?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Join 500+ companies using HireIQ to hire faster, smarter, and more fairly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-background text-foreground rounded-lg font-semibold hover:bg-muted transition-colors"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-primary-foreground/30 text-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              Talk to Sales
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-primary-foreground/70 text-sm">
            {['No credit card required', 'Free 14-day trial', 'Cancel anytime'].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
