import { useState, useRef } from 'react'
import { Upload, FileText, X, CheckCircle, AlertCircle, Loader2, Eye, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'

interface UploadedFile {
  id: string
  name: string
  size: string
  status: 'uploading' | 'done' | 'error'
  progress: number
}

const sampleFiles: UploadedFile[] = [
  { id: '1', name: 'alex_johnson_resume.pdf', size: '245 KB', status: 'done', progress: 100 },
  { id: '2', name: 'maria_chen_cv.pdf', size: '312 KB', status: 'done', progress: 100 },
  { id: '3', name: 'david_williams_resume.docx', size: '189 KB', status: 'done', progress: 100 },
]

export default function ResumeUpload() {
  const [files, setFiles] = useState<UploadedFile[]>(sampleFiles)
  const [isDragging, setIsDragging] = useState(false)
  const [jobRole, setJobRole] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const simulateUpload = (name: string, size: number) => {
    const id = Date.now().toString()
    const sizeStr = size > 1024 * 1024 ? `${(size / 1024 / 1024).toFixed(1)} MB` : `${Math.round(size / 1024)} KB`
    const newFile: UploadedFile = { id, name, size: sizeStr, status: 'uploading', progress: 0 }
    setFiles((prev) => [newFile, ...prev])
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 25
      if (progress >= 100) {
        clearInterval(interval)
        setFiles((prev) => prev.map((f) => f.id === id ? { ...f, progress: 100, status: 'done' } : f))
      } else {
        setFiles((prev) => prev.map((f) => f.id === id ? { ...f, progress: Math.round(progress) } : f))
      }
    }, 300)
  }

  const handleFiles = (fileList: FileList) => {
    Array.from(fileList).forEach((file) => {
      if (file.type === 'application/pdf' || file.name.endsWith('.docx') || file.name.endsWith('.doc')) {
        simulateUpload(file.name, file.size)
      }
    })
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files)
  }

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id))

  const doneCount = files.filter((f) => f.status === 'done').length

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Resume Upload</h1>
          <p className="text-muted-foreground text-sm mt-1">Upload candidate resumes — PDF or DOCX — for AI analysis and scoring.</p>
        </div>

        {/* Job selector */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-base font-semibold text-foreground mb-4">Assign to Job Position</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">Job Role <span className="text-destructive">*</span></label>
              <select
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              >
                <option value="">Select a role…</option>
                <option>Senior React Developer</option>
                <option>Product Manager</option>
                <option>UX Designer</option>
                <option>Data Analyst</option>
                <option>DevOps Engineer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">Department</label>
              <select className="w-full px-4 py-2.5 bg-background border border-input rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm">
                <option value="">Select department…</option>
                <option>Engineering</option>
                <option>Product</option>
                <option>Design</option>
                <option>Analytics</option>
                <option>Operations</option>
              </select>
            </div>
          </div>
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
            isDragging ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/60 hover:bg-muted/30'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => e.target.files && handleFiles(e.target.files)}
          />
          <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload className="w-7 h-7 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {isDragging ? 'Drop files here' : 'Drag & drop resumes here'}
          </h3>
          <p className="text-muted-foreground text-sm mb-4">
            or <span className="text-primary font-medium">browse files</span> from your computer
          </p>
          <div className="flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
            {['PDF', 'DOC', 'DOCX'].map((t) => (
              <span key={t} className="px-3 py-1 bg-muted rounded-full">{t}</span>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">Max 10 files · 10 MB each</p>
        </div>

        {/* File list */}
        {files.length > 0 && (
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-semibold text-foreground">Uploaded Files</h2>
                <p className="text-xs text-muted-foreground mt-0.5">{doneCount} of {files.length} ready for analysis</p>
              </div>
              {doneCount > 0 && (
                <Link to="/resume-analysis"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
                  Analyze All
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>

            <div className="space-y-3">
              {files.map(({ id, name, size, status, progress }) => (
                <div key={id} className="flex items-center gap-4 p-4 bg-muted/40 rounded-lg">
                  <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium text-foreground truncate">{name}</p>
                      <span className="text-xs text-muted-foreground ml-2 shrink-0">{size}</span>
                    </div>
                    {status === 'uploading' && (
                      <div className="w-full bg-muted rounded-full h-1.5">
                        <div
                          className="bg-primary h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    )}
                    {status === 'done' && (
                      <p className="text-xs text-success flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Ready for analysis
                      </p>
                    )}
                    {status === 'error' && (
                      <p className="text-xs text-destructive flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Upload failed
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {status === 'uploading' && <Loader2 className="w-4 h-4 text-primary animate-spin" />}
                    {status === 'done' && (
                      <Link to="/resume-analysis" className="p-1.5 text-muted-foreground hover:text-primary rounded-md hover:bg-accent">
                        <Eye className="w-4 h-4" />
                      </Link>
                    )}
                    <button onClick={() => removeFile(id)} className="p-1.5 text-muted-foreground hover:text-destructive rounded-md hover:bg-accent">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-blue-700 dark:text-blue-300 mb-2">Tips for best results</h3>
          <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1.5">
            {[
              'Use text-based PDFs (not scanned images) for maximum accuracy.',
              'Ensure resumes include contact info, skills, and work history.',
              'Upload all applicants for a role together to enable ranking.',
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Layout>
  )
}
