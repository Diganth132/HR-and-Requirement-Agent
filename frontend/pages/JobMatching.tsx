import { useState } from 'react'
import { Briefcase, Users, Star, Filter, Search, ArrowUpDown, CheckCircle, Clock, XCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

const jobs = [
  { id: '1', title: 'Senior React Developer', dept: 'Engineering', posted: '3d ago', applicants: 84, status: 'Active' },
  { id: '2', title: 'Product Manager', dept: 'Product', posted: '5d ago', applicants: 52, status: 'Active' },
  { id: '3', title: 'UX Designer', dept: 'Design', posted: '1w ago', applicants: 40, status: 'Active' },
  { id: '4', title: 'Data Analyst', dept: 'Analytics', posted: '2w ago', applicants: 28, status: 'Closing' },
]

const matchesMap: Record<string, { name: string; score: number; experience: string; skills: string[]; status: string }[]> = {
  '1': [
    { name: 'Alex Johnson', score: 92, experience: '6 yrs', skills: ['React', 'TypeScript', 'GraphQL'], status: 'Shortlisted' },
    { name: 'Sophie Turner', score: 85, experience: '4 yrs', skills: ['React', 'JavaScript', 'CSS'], status: 'Under Review' },
    { name: 'Liam Park', score: 78, experience: '3 yrs', skills: ['Vue', 'React', 'Node.js'], status: 'Under Review' },
    { name: 'Emma Davis', score: 71, experience: '2 yrs', skills: ['React', 'HTML', 'CSS'], status: 'Pending' },
  ],
  '2': [
    { name: 'Maria Chen', score: 87, experience: '5 yrs', skills: ['Roadmapping', 'Agile', 'SQL'], status: 'Shortlisted' },
    { name: 'Noah Wilson', score: 80, experience: '4 yrs', skills: ['Jira', 'OKRs', 'Figma'], status: 'Under Review' },
    { name: 'Aisha Patel', score: 74, experience: '3 yrs', skills: ['Scrum', 'A/B Testing'], status: 'Pending' },
  ],
  '3': [
    { name: 'Chloe Martin', score: 89, experience: '5 yrs', skills: ['Figma', 'UX Research', 'Prototyping'], status: 'Shortlisted' },
    { name: 'James Lee', score: 76, experience: '3 yrs', skills: ['Sketch', 'Figma', 'CSS'], status: 'Under Review' },
  ],
  '4': [
    { name: 'Ryan Xu', score: 83, experience: '4 yrs', skills: ['SQL', 'Python', 'Tableau'], status: 'Shortlisted' },
    { name: 'Natasha Brown', score: 75, experience: '3 yrs', skills: ['Excel', 'SQL', 'Power BI'], status: 'Under Review' },
    { name: 'David Kim', score: 68, experience: '2 yrs', skills: ['Python', 'R', 'SQL'], status: 'Pending' },
  ],
}

const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
  Shortlisted: { color: 'bg-success/10 text-success', icon: <CheckCircle className="w-3.5 h-3.5" /> },
  'Under Review': { color: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400', icon: <Clock className="w-3.5 h-3.5" /> },
  Pending: { color: 'bg-muted text-muted-foreground', icon: <Clock className="w-3.5 h-3.5" /> },
  Rejected: { color: 'bg-destructive/10 text-destructive', icon: <XCircle className="w-3.5 h-3.5" /> },
}

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 85 ? 'text-success' : score >= 70 ? 'text-yellow-600 dark:text-yellow-400' : 'text-muted-foreground'
  return <span className={`text-xl font-bold ${color}`}>{score}</span>
}

export default function JobMatching() {
  const [selectedJob, setSelectedJob] = useState(jobs[0]!)
  const [search, setSearch] = useState('')
  const [sortAsc, setSortAsc] = useState(false)

  const matches = (matchesMap[selectedJob.id] ?? [])
    .filter((m) => m.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortAsc ? a.score - b.score : b.score - a.score)

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Job Matching</h1>
          <p className="text-muted-foreground text-sm mt-1">View AI-ranked candidate matches for each open position.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Job list */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Open Positions</h2>
            {jobs.map((job) => (
              <button
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className={`w-full text-left p-4 rounded-xl border transition-colors ${
                  selectedJob.id === job.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-card hover:bg-accent'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{job.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{job.dept}</p>
                  </div>
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Briefcase className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 text-xs">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Users className="w-3 h-3" />
                    {job.applicants} applicants
                  </span>
                  <span className={`px-2 py-0.5 rounded-full font-medium ${
                    job.status === 'Active' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                  }`}>
                    {job.status}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Matches panel */}
          <div className="lg:col-span-3 space-y-5">
            {/* Header */}
            <div className="bg-card border border-border rounded-xl p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-foreground">{selectedJob.title}</h2>
                  <p className="text-sm text-muted-foreground">{selectedJob.dept} · Posted {selectedJob.posted} · {selectedJob.applicants} total applicants</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <div className="text-center px-4 py-2 bg-muted rounded-lg">
                    <div className="text-lg font-bold text-foreground">{matches.filter((m) => m.status === 'Shortlisted').length}</div>
                    <div className="text-xs text-muted-foreground">Shortlisted</div>
                  </div>
                  <div className="text-center px-4 py-2 bg-muted rounded-lg">
                    <div className="text-lg font-bold text-foreground">{matches.length}</div>
                    <div className="text-xs text-muted-foreground">Matched</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search candidates…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                />
              </div>
              <button
                onClick={() => setSortAsc(!sortAsc)}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-border bg-card text-foreground rounded-lg text-sm hover:bg-accent transition-colors"
              >
                <ArrowUpDown className="w-4 h-4" />
                Score {sortAsc ? '↑' : '↓'}
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2.5 border border-border bg-card text-foreground rounded-lg text-sm hover:bg-accent transition-colors">
                <Filter className="w-4 h-4" />
                Filter
              </button>
            </div>

            {/* Candidate cards */}
            <div className="space-y-3">
              {matches.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Users className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  <p>No candidates found</p>
                </div>
              ) : (
                matches.map((m, idx) => {
                  const sc = statusConfig[m.status] ?? statusConfig['Pending']!
                  return (
                    <div key={m.name} className="bg-card border border-border rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                      {/* Rank */}
                      <div className="text-2xl font-black text-muted-foreground/30 w-8 shrink-0">
                        #{idx + 1}
                      </div>

                      {/* Avatar */}
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
                        {m.name.split(' ').map((n) => n[0]).join('')}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-semibold text-foreground">{m.name}</p>
                          <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${sc.color}`}>
                            {sc.icon}{m.status}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{m.experience} experience</p>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {m.skills.map((s) => (
                            <span key={s} className="px-2 py-0.5 bg-muted text-xs text-muted-foreground rounded-full">{s}</span>
                          ))}
                        </div>
                      </div>

                      {/* Score */}
                      <div className="text-center shrink-0">
                        <ScoreBadge score={m.score} />
                        <div className="text-xs text-muted-foreground flex items-center gap-1 justify-center mt-0.5">
                          <Star className="w-3 h-3" /> Match
                        </div>
                      </div>

                      {/* Action */}
                      <Link
                        to="/resume-analysis"
                        className="shrink-0 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:bg-primary/90 transition-colors"
                      >
                        View Profile
                      </Link>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
