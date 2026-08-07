import { useState } from 'react'
import { Users, Briefcase, Settings, Shield, Bell, Plus, Edit, Trash2, CheckCircle, XCircle, Search } from 'lucide-react'
import Layout from '../components/Layout'

const tabs = [
  { id: 'users', label: 'Users', icon: Users },
  { id: 'jobs', label: 'Job Postings', icon: Briefcase },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'security', label: 'Security', icon: Shield },
]

const users = [
  { id: '1', name: 'Sarah Mitchell', email: 'sarah@company.com', role: 'Admin', dept: 'HR', status: 'Active', joined: 'Jan 2024' },
  { id: '2', name: 'James Okafor', email: 'james@company.com', role: 'Recruiter', dept: 'HR', status: 'Active', joined: 'Mar 2024' },
  { id: '3', name: 'Priya Nair', email: 'priya@company.com', role: 'Recruiter', dept: 'Talent', status: 'Active', joined: 'Apr 2024' },
  { id: '4', name: 'Tom Bradley', email: 'tom@company.com', role: 'Viewer', dept: 'Operations', status: 'Inactive', joined: 'Jun 2024' },
  { id: '5', name: 'Linda Park', email: 'linda@company.com', role: 'Manager', dept: 'Engineering', status: 'Active', joined: 'Jul 2024' },
]

const jobPostings = [
  { id: '1', title: 'Senior React Developer', dept: 'Engineering', posted: 'Jan 10, 2025', applicants: 84, status: 'Active' },
  { id: '2', title: 'Product Manager', dept: 'Product', posted: 'Jan 8, 2025', applicants: 52, status: 'Active' },
  { id: '3', title: 'UX Designer', dept: 'Design', posted: 'Jan 3, 2025', applicants: 40, status: 'Active' },
  { id: '4', title: 'Data Analyst', dept: 'Analytics', posted: 'Dec 28, 2024', applicants: 28, status: 'Closed' },
  { id: '5', title: 'DevOps Engineer', dept: 'Infrastructure', posted: 'Dec 15, 2024', applicants: 19, status: 'Active' },
]

const roleColors: Record<string, string> = {
  Admin: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  Recruiter: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Manager: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Viewer: 'bg-muted text-muted-foreground',
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState('users')
  const [search, setSearch] = useState('')
  const [showNewJobForm, setShowNewJobForm] = useState(false)
  const [settings, setSettings] = useState({
    autoScoring: true, emailNotifications: true,
    weeklyReport: false, aiJobDescription: true,
    dataRetention: '12', language: 'English',
  })

  const filteredUsers = users.filter(
    (u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  )
  const filteredJobs = jobPostings.filter((j) => j.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage users, job postings, and system configuration.</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 p-1 bg-muted rounded-xl w-fit">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setSearch('') }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Users tab */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="text" placeholder="Search users…" value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Plus className="w-4 h-4" /> Add User
              </button>
            </div>

            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      {['Name', 'Role', 'Department', 'Status', 'Joined', 'Actions'].map((h) => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredUsers.map(({ id, name, email, role, dept, status, joined }) => (
                      <tr key={id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                              {name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{name}</p>
                              <p className="text-xs text-muted-foreground">{email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleColors[role] ?? ''}`}>{role}</span>
                        </td>
                        <td className="px-5 py-4 text-muted-foreground">{dept}</td>
                        <td className="px-5 py-4">
                          <span className={`inline-flex items-center gap-1 text-xs font-medium ${
                            status === 'Active' ? 'text-success' : 'text-muted-foreground'
                          }`}>
                            {status === 'Active' ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                            {status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-muted-foreground text-xs">{joined}</td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-1.5 text-muted-foreground hover:text-primary rounded-md hover:bg-accent">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 text-muted-foreground hover:text-destructive rounded-md hover:bg-accent">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Jobs tab */}
        {activeTab === 'jobs' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="text" placeholder="Search job postings…" value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-background border border-input rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <button
                onClick={() => setShowNewJobForm(!showNewJobForm)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                <Plus className="w-4 h-4" /> New Job Posting
              </button>
            </div>

            {showNewJobForm && (
              <div className="bg-card border border-border rounded-xl p-6">
                <h3 className="text-base font-semibold text-foreground mb-4">Create Job Posting</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[['Job Title', 'text', 'e.g. Senior Engineer'], ['Department', 'text', 'e.g. Engineering'],
                    ['Location', 'text', 'e.g. Remote'], ['Salary Range', 'text', 'e.g. $80k – $120k']].map(([label, type, placeholder]) => (
                    <div key={label as string}>
                      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
                      <input type={type as string} placeholder={placeholder as string}
                        className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-foreground mb-1.5">Job Description</label>
                  <textarea rows={3} placeholder="Describe the role, responsibilities, and requirements…"
                    className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm resize-none" />
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={() => setShowNewJobForm(false)}
                    className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                    Publish Job
                  </button>
                  <button onClick={() => setShowNewJobForm(false)}
                    className="px-5 py-2.5 border border-border bg-card text-foreground rounded-lg text-sm font-medium hover:bg-accent transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="bg-card border border-border rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    {['Job Title', 'Department', 'Posted', 'Applicants', 'Status', 'Actions'].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredJobs.map(({ id, title, dept, posted, applicants, status }) => (
                    <tr key={id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-5 py-4 font-medium text-foreground">{title}</td>
                      <td className="px-5 py-4 text-muted-foreground">{dept}</td>
                      <td className="px-5 py-4 text-muted-foreground text-xs">{posted}</td>
                      <td className="px-5 py-4 text-foreground">{applicants}</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          status === 'Active' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
                        }`}>{status}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button className="p-1.5 text-muted-foreground hover:text-primary rounded-md hover:bg-accent"><Edit className="w-4 h-4" /></button>
                          <button className="p-1.5 text-muted-foreground hover:text-destructive rounded-md hover:bg-accent"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings tab */}
        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Toggle settings */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-base font-semibold text-foreground mb-5 flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary" /> Notifications & Automation
              </h3>
              <div className="space-y-4">
                {[
                  { key: 'autoScoring', label: 'Auto-score new resumes', desc: 'AI scores resumes on upload' },
                  { key: 'emailNotifications', label: 'Email notifications', desc: 'Receive alerts for new applicants' },
                  { key: 'weeklyReport', label: 'Weekly summary report', desc: 'Get weekly hiring digest' },
                  { key: 'aiJobDescription', label: 'AI job description assist', desc: 'Generate JDs with AI' },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                    <button
                      onClick={() => setSettings((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))}
                      className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${
                        settings[key as keyof typeof settings] ? 'bg-primary' : 'bg-muted'
                      }`}
                    >
                      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${
                        settings[key as keyof typeof settings] ? 'translate-x-5' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* General settings */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-base font-semibold text-foreground mb-5 flex items-center gap-2">
                <Settings className="w-4 h-4 text-primary" /> General
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Platform Language</label>
                  <select className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm">
                    <option>English</option><option>French</option><option>German</option><option>Spanish</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Data Retention (months)</label>
                  <select className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm">
                    <option>6</option><option>12</option><option>24</option><option>36</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Timezone</label>
                  <select className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm">
                    <option>UTC</option><option>America/New_York</option><option>Europe/London</option><option>Asia/Kolkata</option>
                  </select>
                </div>
                <button className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Security tab */}
        {activeTab === 'security' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-base font-semibold text-foreground mb-5 flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" /> Access Control
              </h3>
              <div className="space-y-3">
                {[
                  { role: 'Admin', perms: ['Full access', 'User management', 'Settings', 'Delete data'] },
                  { role: 'Recruiter', perms: ['View candidates', 'Upload resumes', 'Schedule interviews'] },
                  { role: 'Manager', perms: ['View reports', 'Approve offers', 'View candidates'] },
                  { role: 'Viewer', perms: ['View reports only'] },
                ].map(({ role, perms }) => (
                  <div key={role} className="p-4 bg-muted/40 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleColors[role] ?? ''}`}>{role}</span>
                      <button className="text-xs text-primary hover:underline">Edit</button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {perms.map((p) => (
                        <span key={p} className="text-xs px-2 py-0.5 bg-card border border-border rounded-full text-muted-foreground">{p}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-base font-semibold text-foreground mb-5 flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" /> Security Settings
              </h3>
              <div className="space-y-4">
                {[
                  { label: 'Two-Factor Authentication', desc: 'Require 2FA for all admins', enabled: true },
                  { label: 'SSO Integration', desc: 'Enable Single Sign-On', enabled: false },
                  { label: 'Audit Logging', desc: 'Log all user actions', enabled: true },
                  { label: 'IP Restriction', desc: 'Whitelist office IP ranges', enabled: false },
                ].map(({ label, desc, enabled }) => (
                  <div key={label} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{label}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                    <div className={`relative w-10 h-6 rounded-full ${enabled ? 'bg-primary' : 'bg-muted'}`}>
                      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${enabled ? 'translate-x-5' : 'translate-x-1'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
