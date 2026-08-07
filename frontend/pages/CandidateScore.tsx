import { useState } from 'react'
import { Star, TrendingUp, Award, Filter, Search, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import Layout from '../components/Layout'

const allCandidates = [
  {
    id: '1', name: 'Alex Johnson', role: 'Senior React Developer', overall: 92,
    dimensions: { technical: 95, experience: 88, education: 80, communication: 85, cultureFit: 90 },
    badge: 'Top Pick', stage: 'Shortlisted',
  },
  {
    id: '2', name: 'Chloe Martin', role: 'UX Designer', overall: 89,
    dimensions: { technical: 85, experience: 90, education: 78, communication: 92, cultureFit: 88 },
    badge: 'Top Pick', stage: 'Shortlisted',
  },
  {
    id: '3', name: 'Maria Chen', role: 'Product Manager', overall: 87,
    dimensions: { technical: 75, experience: 85, education: 95, communication: 92, cultureFit: 88 },
    badge: 'Strong', stage: 'Interview',
  },
  {
    id: '4', name: 'Ryan Xu', role: 'Data Analyst', overall: 83,
    dimensions: { technical: 88, experience: 78, education: 75, communication: 80, cultureFit: 82 },
    badge: 'Strong', stage: 'Interview',
  },
  {
    id: '5', name: 'Sophie Turner', role: 'Senior React Developer', overall: 78,
    dimensions: { technical: 80, experience: 75, education: 70, communication: 78, cultureFit: 82 },
    badge: 'Good', stage: 'Under Review',
  },
  {
    id: '6', name: 'David Williams', role: 'DevOps Engineer', overall: 75,
    dimensions: { technical: 85, experience: 72, education: 70, communication: 68, cultureFit: 76 },
    badge: 'Good', stage: 'Under Review',
  },
  {
    id: '7', name: 'Natasha Brown', role: 'Data Analyst', overall: 68,
    dimensions: { technical: 70, experience: 65, education: 72, communication: 74, cultureFit: 68 },
    badge: 'Average', stage: 'Pending',
  },
]

const badgeConfig: Record<string, string> = {
  'Top Pick': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Strong: 'bg-success/10 text-success',
  Good: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Average: 'bg-muted text-muted-foreground',
}

const stageConfig: Record<string, string> = {
  Shortlisted: 'bg-success/10 text-success',
  Interview: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Under Review': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Pending: 'bg-muted text-muted-foreground',
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-xs font-semibold text-foreground">{value}</span>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <div className={`h-2 rounded-full transition-all`} style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

const dimensionColors: Record<string, string> = {
  technical: 'hsl(var(--chart-1))',
  experience: 'hsl(var(--chart-2))',
  education: 'hsl(var(--chart-3))',
  communication: 'hsl(var(--chart-4))',
  cultureFit: 'hsl(var(--chart-5))',
}

export default function CandidateScore() {
  const [search, setSearch] = useState('')
  const [selectedRole, setSelectedRole] = useState('All')
  const [selected, setSelected] = useState(allCandidates[0]!)

  const roles = ['All', ...Array.from(new Set(allCandidates.map((c) => c.role)))]

  const filtered = allCandidates
    .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
    .filter((c) => selectedRole === 'All' || c.role === selectedRole)

  const chartData = Object.entries(selected.dimensions).map(([key, val]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1).replace('Fit', ' Fit').replace('cultureFit', 'Culture Fit'),
    score: val,
  }))

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Candidate Scores</h1>
          <p className="text-muted-foreground text-sm mt-1">AI-generated rankings across 5 dimensions.</p>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Scored', value: allCandidates.length, icon: Star, color: 'text-yellow-500' },
            { label: 'Shortlisted', value: allCandidates.filter(c => c.stage === 'Shortlisted').length, icon: Award, color: 'text-success' },
            { label: 'In Interview', value: allCandidates.filter(c => c.stage === 'Interview').length, icon: TrendingUp, color: 'text-blue-500' },
            { label: 'Avg Score', value: Math.round(allCandidates.reduce((s, c) => s + c.overall, 0) / allCandidates.length), icon: Star, color: 'text-primary' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-card border border-border rounded-xl p-4">
              <Icon className={`w-5 h-5 ${color} mb-2`} />
              <div className="text-2xl font-bold text-foreground">{value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Candidate list */}
          <div className="space-y-4">
            {/* Filters */}
            <div className="space-y-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search candidates…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="flex-1 px-3 py-2 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                >
                  {roles.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
            </div>

            {/* List */}
            <div className="space-y-2">
              {filtered.map((c, idx) => (
                <button
                  key={c.id}
                  onClick={() => setSelected(c)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    selected.id === c.id ? 'border-primary bg-primary/5' : 'border-border bg-card hover:bg-accent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-black text-muted-foreground/30 w-6">#{idx + 1}</span>
                    <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold shrink-0">
                      {c.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{c.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{c.role}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-base font-bold text-primary">{c.overall}</div>
                      <ChevronRight className="w-3 h-3 text-muted-foreground ml-auto" />
                    </div>
                  </div>
                  <div className="flex gap-2 mt-2 ml-9">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeConfig[c.badge] ?? ''}`}>{c.badge}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${stageConfig[c.stage] ?? ''}`}>{c.stage}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Detail */}
          <div className="lg:col-span-2 space-y-5">
            {/* Score header */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-xl">
                    {selected.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{selected.name}</h2>
                    <p className="text-muted-foreground text-sm">{selected.role}</p>
                    <div className="flex gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeConfig[selected.badge] ?? ''}`}>{selected.badge}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${stageConfig[selected.stage] ?? ''}`}>{selected.stage}</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-black text-primary">{selected.overall}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 flex items-center justify-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> Overall Score
                  </div>
                </div>
              </div>

              {/* Dimension bars */}
              <div className="mt-6 space-y-3">
                {Object.entries(selected.dimensions).map(([key, val]) => (
                  <ScoreBar
                    key={key}
                    label={key.charAt(0).toUpperCase() + key.slice(1).replace('cultureFit', 'Culture Fit')}
                    value={val}
                    color={dimensionColors[key] ?? 'hsl(var(--chart-1))'}
                  />
                ))}
              </div>
            </div>

            {/* Bar chart */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-sm font-semibold text-foreground mb-4">Score Breakdown</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData} barSize={36}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                    {chartData.map((_, i) => (
                      <Cell key={i} fill={`hsl(var(--chart-${(i % 5) + 1}))`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3">
              <Link to="/interview"
                className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                Schedule Interview
              </Link>
              <Link to="/resume-analysis"
                className="px-5 py-2.5 border border-border bg-card text-foreground rounded-lg text-sm font-medium hover:bg-accent transition-colors">
                View Full Resume
              </Link>
              <button className="px-5 py-2.5 border border-destructive/30 text-destructive rounded-lg text-sm font-medium hover:bg-destructive/10 transition-colors">
                Reject Candidate
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
