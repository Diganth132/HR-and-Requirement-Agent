import { Link } from 'react-router-dom'
import { Users, FileText, Briefcase, Clock, TrendingUp, CheckCircle, AlertCircle, ArrowRight, Calendar, Star } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import Layout from '../components/Layout'

const stats = [
  { label: 'Total Applicants', value: '1,284', change: '+12%', trend: 'up', icon: Users, color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  { label: 'Open Positions', value: '34', change: '+3 this week', trend: 'up', icon: Briefcase, color: 'bg-green-500/10 text-green-600 dark:text-green-400' },
  { label: 'Resumes Reviewed', value: '892', change: '69% of total', trend: 'neutral', icon: FileText, color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400' },
  { label: 'Avg. Time to Hire', value: '14 days', change: '-3 days vs last mo.', trend: 'up', icon: Clock, color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400' },
]

const funnelData = [
  { stage: 'Applied', count: 1284 },
  { stage: 'Screened', count: 892 },
  { stage: 'Interviewed', count: 310 },
  { stage: 'Offered', count: 78 },
  { stage: 'Hired', count: 52 },
]

const weeklyData = [
  { day: 'Mon', applications: 42, hires: 3 },
  { day: 'Tue', applications: 68, hires: 5 },
  { day: 'Wed', applications: 55, hires: 2 },
  { day: 'Thu', applications: 80, hires: 7 },
  { day: 'Fri', applications: 95, hires: 8 },
  { day: 'Sat', applications: 30, hires: 1 },
  { day: 'Sun', applications: 20, hires: 0 },
]

const recentActivity = [
  { type: 'application', text: 'Alex Johnson applied for Senior React Developer', time: '5m ago', icon: FileText, color: 'text-blue-500' },
  { type: 'interview', text: 'Interview scheduled with Maria Chen — Product Manager', time: '22m ago', icon: Calendar, color: 'text-green-500' },
  { type: 'offer', text: 'Offer sent to David Williams for DevOps Engineer', time: '1h ago', icon: CheckCircle, color: 'text-success' },
  { type: 'score', text: 'AI scored 12 new resumes for UX Designer role', time: '2h ago', icon: Star, color: 'text-yellow-500' },
  { type: 'alert', text: 'Data Analyst role closing in 2 days — 3 applicants pending', time: '3h ago', icon: AlertCircle, color: 'text-destructive' },
]

const openJobs = [
  { title: 'Senior React Developer', dept: 'Engineering', applicants: 84, status: 'Active', match: 92 },
  { title: 'Product Manager', dept: 'Product', applicants: 52, status: 'Active', match: 87 },
  { title: 'UX Designer', dept: 'Design', applicants: 40, status: 'Active', match: 79 },
  { title: 'Data Analyst', dept: 'Analytics', applicants: 28, status: 'Closing', match: 71 },
  { title: 'DevOps Engineer', dept: 'Infrastructure', applicants: 19, status: 'Active', match: 85 },
]

export default function Dashboard() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Recruitment Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-1">Welcome back! Here's what's happening today.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/resume-upload"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
              <FileText className="w-4 h-4" />
              Upload Resumes
            </Link>
            <Link to="/job-matching"
              className="inline-flex items-center gap-2 px-4 py-2 border border-border bg-card text-foreground rounded-lg text-sm font-medium hover:bg-accent transition-colors">
              <Briefcase className="w-4 h-4" />
              View Jobs
            </Link>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map(({ label, value, change, icon: Icon, color }) => (
            <div key={label} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-muted-foreground">{label}</span>
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-foreground">{value}</div>
              <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                <TrendingUp className="w-3 h-3 text-success" />
                {change}
              </div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Hiring funnel */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-base font-semibold text-foreground mb-5">Hiring Funnel</h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={funnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis dataKey="stage" type="category" width={80} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly activity */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-base font-semibold text-foreground mb-5">Weekly Activity</h2>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="applications" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} name="Applications" />
                <Line type="monotone" dataKey="hires" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} name="Hires" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Open Jobs */}
          <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-foreground">Open Positions</h2>
              <Link to="/job-matching" className="text-sm text-primary flex items-center gap-1 hover:underline">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {openJobs.map(({ title, dept, applicants, status, match }) => (
                <div key={title} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{title}</p>
                    <p className="text-xs text-muted-foreground">{dept} · {applicants} applicants</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-success">{match}% match</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      status === 'Active' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                    }`}>
                      {status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-base font-semibold text-foreground mb-5">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map(({ text, time, icon: Icon, color }, idx) => (
                <div key={idx} className="flex gap-3">
                  <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${color}`} />
                  <div>
                    <p className="text-xs text-foreground leading-relaxed">{text}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
