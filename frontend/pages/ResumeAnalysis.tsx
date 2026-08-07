import { useState } from 'react'
import { Brain, CheckCircle, AlertCircle, Star, User, Briefcase, GraduationCap, Code, Phone, Mail, MapPin, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts'
import Layout from '../components/Layout'

const candidates = [
  {
    id: '1', name: 'Alex Johnson', role: 'Senior React Developer',
    email: 'alex@email.com', phone: '+1 555-0101', location: 'San Francisco, CA',
    score: 92, experience: 6, education: 'B.Sc. Computer Science, MIT',
    summary: 'Experienced front-end engineer specializing in React, TypeScript and performance optimization with 6 years at FAANG-level companies.',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS', 'Tailwind CSS', 'Jest'],
    radarData: [
      { skill: 'Technical', score: 95 }, { skill: 'Experience', score: 88 },
      { skill: 'Education', score: 80 }, { skill: 'Culture Fit', score: 90 }, { skill: 'Communication', score: 85 },
    ],
    strengths: ['Strong TypeScript expertise', 'Proven leadership on 10+ projects', 'Open source contributor'],
    gaps: ['Limited backend experience', 'No mobile development'],
    status: 'Shortlisted',
  },
  {
    id: '2', name: 'Maria Chen', role: 'Product Manager',
    email: 'maria@email.com', phone: '+1 555-0202', location: 'New York, NY',
    score: 87, experience: 5, education: 'MBA, Harvard Business School',
    summary: 'Strategic product leader with 5 years driving roadmap execution across B2B SaaS products. Strong data-driven decision making.',
    skills: ['Roadmapping', 'Agile', 'SQL', 'Figma', 'Jira', 'A/B Testing', 'OKRs'],
    radarData: [
      { skill: 'Technical', score: 75 }, { skill: 'Experience', score: 85 },
      { skill: 'Education', score: 95 }, { skill: 'Culture Fit', score: 88 }, { skill: 'Communication', score: 92 },
    ],
    strengths: ['Harvard MBA', 'Strong cross-functional leadership', 'Data-driven approach'],
    gaps: ['Limited engineering background', 'No enterprise experience'],
    status: 'Under Review',
  },
  {
    id: '3', name: 'David Williams', role: 'DevOps Engineer',
    email: 'david@email.com', phone: '+1 555-0303', location: 'Austin, TX',
    score: 78, experience: 4, education: 'B.Eng. Software, UT Austin',
    summary: 'DevOps engineer with 4 years building CI/CD pipelines, container orchestration, and cloud infrastructure at scale.',
    skills: ['Kubernetes', 'Docker', 'Terraform', 'AWS', 'Jenkins', 'Python', 'Bash'],
    radarData: [
      { skill: 'Technical', score: 88 }, { skill: 'Experience', score: 78 },
      { skill: 'Education', score: 72 }, { skill: 'Culture Fit', score: 80 }, { skill: 'Communication', score: 70 },
    ],
    strengths: ['Strong Kubernetes expertise', 'AWS certified', 'Cost optimization track record'],
    gaps: ['Limited security experience', 'Communication skills need development'],
    status: 'Under Review',
  },
]

const statusColors: Record<string, string> = {
  Shortlisted: 'bg-success/10 text-success',
  'Under Review': 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
  Rejected: 'bg-destructive/10 text-destructive',
}

export default function ResumeAnalysis() {
  const [selected, setSelected] = useState(candidates[0]!)

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Resume Analysis</h1>
          <p className="text-muted-foreground text-sm mt-1">AI-powered candidate evaluation and fit scoring.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Candidate list */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Candidates ({candidates.length})</h2>
            {candidates.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelected(c)}
                className={`w-full text-left p-4 rounded-xl border transition-colors ${
                  selected.id === c.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-card hover:bg-accent'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                      {c.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">{c.score}</div>
                    <div className="text-xs text-muted-foreground">score</div>
                  </div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[c.status] ?? ''}`}>
                  {c.status}
                </span>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-2 space-y-5">
            {/* Header card */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {selected.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{selected.name}</h2>
                    <p className="text-muted-foreground text-sm">{selected.role}</p>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{selected.email}</span>
                      <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{selected.phone}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{selected.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 text-sm rounded-full font-medium ${statusColors[selected.status] ?? ''}`}>
                    {selected.status}
                  </span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mt-4 leading-relaxed">{selected.summary}</p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-border">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{selected.score}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 flex items-center justify-center gap-1">
                    <Star className="w-3 h-3" /> AI Score
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{selected.experience}y</div>
                  <div className="text-xs text-muted-foreground mt-0.5 flex items-center justify-center gap-1">
                    <Briefcase className="w-3 h-3" /> Experience
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{selected.skills.length}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 flex items-center justify-center gap-1">
                    <Code className="w-3 h-3" /> Skills
                  </div>
                </div>
              </div>
            </div>

            {/* Radar + Skills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Radar */}
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Brain className="w-4 h-4 text-primary" /> AI Assessment
                </h3>
                <ResponsiveContainer width="100%" height={180}>
                  <RadarChart data={selected.radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11 }} />
                    <Radar dataKey="score" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.3} />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Education & Skills */}
              <div className="space-y-4">
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-primary" /> Education
                  </h3>
                  <p className="text-sm text-foreground">{selected.education}</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Code className="w-4 h-4 text-primary" /> Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selected.skills.map((s) => (
                      <span key={s} className="px-2.5 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Strengths & Gaps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success" /> Strengths
                </h3>
                <ul className="space-y-2">
                  {selected.strengths.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />{s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-yellow-500" /> Skill Gaps
                </h3>
                <ul className="space-y-2">
                  {selected.gaps.map((g) => (
                    <li key={g} className="flex items-start gap-2 text-sm text-foreground">
                      <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />{g}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Link to="/interview"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                Schedule Interview <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/job-matching"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-border bg-card text-foreground rounded-lg text-sm font-medium hover:bg-accent transition-colors">
                <User className="w-4 h-4" /> View Job Match
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
