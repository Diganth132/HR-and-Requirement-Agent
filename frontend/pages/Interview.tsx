import { useState } from 'react'
import { Calendar, Clock, Video, MessageSquare, ChevronDown, ChevronUp, CheckCircle, Plus, User } from 'lucide-react'
import Layout from '../components/Layout'

const scheduled = [
  {
    id: '1', candidate: 'Alex Johnson', role: 'Senior React Developer', interviewer: 'Sarah Mitchell',
    date: 'Mon, Jan 20', time: '10:00 AM', duration: '45 min', type: 'Video', status: 'Confirmed',
  },
  {
    id: '2', candidate: 'Maria Chen', role: 'Product Manager', interviewer: 'James Okafor',
    date: 'Tue, Jan 21', time: '2:00 PM', duration: '60 min', type: 'Video', status: 'Pending',
  },
  {
    id: '3', candidate: 'Chloe Martin', role: 'UX Designer', interviewer: 'Priya Nair',
    date: 'Wed, Jan 22', time: '11:30 AM', duration: '45 min', type: 'In-person', status: 'Confirmed',
  },
  {
    id: '4', candidate: 'Ryan Xu', role: 'Data Analyst', interviewer: 'Tom Bradley',
    date: 'Thu, Jan 23', time: '3:00 PM', duration: '30 min', type: 'Phone', status: 'Pending',
  },
]

const questionBanks: Record<string, { category: string; questions: string[] }[]> = {
  engineering: [
    {
      category: 'Technical',
      questions: [
        'Walk me through your experience with React hooks and when you would use useReducer vs useState.',
        'How do you approach performance optimization in large React applications?',
        'Describe a challenging technical problem you solved recently. What was your approach?',
        'How do you ensure code quality and maintainability in your projects?',
      ],
    },
    {
      category: 'Behavioral',
      questions: [
        'Tell me about a time you had to work with an ambiguous requirement. How did you handle it?',
        'Describe a situation where you disagreed with a technical decision. What did you do?',
        'How do you prioritize tasks when you have multiple deadlines?',
      ],
    },
    {
      category: 'Culture Fit',
      questions: [
        'What excites you most about this role and our company?',
        'How do you stay up to date with the latest front-end trends?',
        'Describe your ideal work environment.',
      ],
    },
  ],
  product: [
    {
      category: 'Strategy',
      questions: [
        'How do you prioritize features when you have more requests than capacity?',
        'Walk me through how you\'ve built a product roadmap from scratch.',
        'How do you balance user needs with business goals?',
      ],
    },
    {
      category: 'Execution',
      questions: [
        'Describe a product launch that didn\'t go as planned. What did you learn?',
        'How do you measure the success of a product feature?',
        'Tell me about a time you had to make a decision with limited data.',
      ],
    },
  ],
}

export default function Interview() {
  const [expandedQ, setExpandedQ] = useState<string | null>('engineering')
  const [expandedCat, setExpandedCat] = useState<string | null>('Technical')
  const [showScheduleForm, setShowScheduleForm] = useState(false)
  const [formData, setFormData] = useState({
    candidate: '', role: '', interviewer: '', date: '', time: '', duration: '45', type: 'Video',
  })

  const statusColor: Record<string, string> = {
    Confirmed: 'bg-success/10 text-success',
    Pending: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
    Cancelled: 'bg-destructive/10 text-destructive',
  }

  const typeIcon: Record<string, React.ReactNode> = {
    Video: <Video className="w-3.5 h-3.5" />,
    'In-person': <User className="w-3.5 h-3.5" />,
    Phone: <MessageSquare className="w-3.5 h-3.5" />,
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Interviews</h1>
            <p className="text-muted-foreground text-sm mt-1">Schedule interviews and generate AI question banks.</p>
          </div>
          <button
            onClick={() => setShowScheduleForm(!showScheduleForm)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Schedule Interview
          </button>
        </div>

        {/* Schedule form */}
        {showScheduleForm && (
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-base font-semibold text-foreground mb-5">New Interview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { label: 'Candidate Name', field: 'candidate', type: 'text', placeholder: 'Alex Johnson' },
                { label: 'Job Role', field: 'role', type: 'text', placeholder: 'Senior React Developer' },
                { label: 'Interviewer', field: 'interviewer', type: 'text', placeholder: 'Sarah Mitchell' },
                { label: 'Date', field: 'date', type: 'date', placeholder: '' },
                { label: 'Time', field: 'time', type: 'time', placeholder: '' },
              ].map(({ label, field, type, placeholder }) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={formData[field as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                    className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                >
                  <option>Video</option>
                  <option>In-person</option>
                  <option>Phone</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setShowScheduleForm(false)}
                className="px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Confirm Interview
              </button>
              <button
                onClick={() => setShowScheduleForm(false)}
                className="px-5 py-2.5 border border-border bg-card text-foreground rounded-lg text-sm font-medium hover:bg-accent transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Scheduled interviews */}
        <div>
          <h2 className="text-base font-semibold text-foreground mb-4">Upcoming Interviews</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {scheduled.map(({ id, candidate, role, interviewer, date, time, duration, type, status }) => (
              <div key={id} className="bg-card border border-border rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                      {candidate.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{candidate}</p>
                      <p className="text-xs text-muted-foreground">{role}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[status] ?? ''}`}>
                    {status}
                  </span>
                </div>

                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    {date} at {time}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    {duration} · {type}
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-primary" />
                    Interviewer: {interviewer}
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-xs font-medium hover:bg-primary/90 transition-colors">
                    {typeIcon[type]}
                    Join
                  </button>
                  <button className="px-3 py-1.5 border border-border bg-card text-foreground rounded-md text-xs font-medium hover:bg-accent transition-colors">
                    Reschedule
                  </button>
                  <button className="px-3 py-1.5 border border-destructive/30 text-destructive rounded-md text-xs font-medium hover:bg-destructive/10 transition-colors">
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Question Banks */}
        <div>
          <h2 className="text-base font-semibold text-foreground mb-4">AI Question Banks</h2>
          <div className="space-y-4">
            {Object.entries(questionBanks).map(([key, categories]) => (
              <div key={key} className="bg-card border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedQ(expandedQ === key ? null : key)}
                  className="w-full flex items-center justify-between p-5 hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MessageSquare className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-sm font-semibold text-foreground capitalize">{key} Interview Questions</span>
                  </div>
                  {expandedQ === key ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>

                {expandedQ === key && (
                  <div className="px-5 pb-5 space-y-4">
                    {categories.map(({ category, questions }) => (
                      <div key={category}>
                        <button
                          onClick={() => setExpandedCat(expandedCat === category ? null : category)}
                          className="flex items-center gap-2 text-sm font-medium text-primary mb-2 w-full text-left"
                        >
                          {expandedCat === category ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          {category}
                        </button>
                        {expandedCat === category && (
                          <ol className="space-y-2 ml-5">
                            {questions.map((q, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                                <CheckCircle className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                                {q}
                              </li>
                            ))}
                          </ol>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
