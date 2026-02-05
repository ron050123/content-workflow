import { useState } from 'react'
import WorkflowVisualization from './components/WorkflowVisualization'
import WorkflowControlPanel from './components/WorkflowControlPanel'
import ContentReview from './components/ContentReview'
import PerformanceDashboard from './components/PerformanceDashboard'
import Settings from './components/Settings'

function App() {
  const [activeView, setActiveView] = useState('workflow')
  const [workflowStatus, setWorkflowStatus] = useState({})
  const [pendingContent, setPendingContent] = useState([])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">
              Content Workflow Manager
            </h1>
            <nav className="flex gap-4">
              <button
                onClick={() => setActiveView('workflow')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeView === 'workflow'
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Workflow
              </button>
              <button
                onClick={() => setActiveView('review')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                  activeView === 'review'
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>Review ({pendingContent.length})</span>
                {pendingContent.filter(c => !c.reviewStatus).length > 0 && (
                  <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
                    {pendingContent.filter(c => !c.reviewStatus).length} pending
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveView('performance')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeView === 'performance'
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Performance
              </button>
              <button
                onClick={() => setActiveView('settings')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeView === 'settings'
                    ? 'bg-primary-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Settings
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'workflow' && (
          <div className="space-y-6">
            <WorkflowVisualization workflowStatus={workflowStatus} />
            <WorkflowControlPanel
              onStatusUpdate={setWorkflowStatus}
              onContentGenerated={(content) =>
                setPendingContent((prev) => [...prev, content])
              }
            />
          </div>
        )}
        {activeView === 'review' && (
          <ContentReview
            pendingContent={pendingContent}
            onApprove={(id, result) =>
              setPendingContent((prev) =>
                prev.map((c) =>
                  c.id === id
                    ? { ...c, reviewStatus: 'approved', approvedAt: new Date().toISOString(), websitePost: result?.websitePost }
                    : c
                )
              )
            }
            onReject={(id) =>
              setPendingContent((prev) =>
                prev.map((c) =>
                  c.id === id
                    ? { ...c, reviewStatus: 'rejected', rejectedAt: new Date().toISOString() }
                    : c
                )
              )
            }
          />
        )}
        {activeView === 'performance' && <PerformanceDashboard />}
        {activeView === 'settings' && <Settings />}
      </main>
    </div>
  )
}

export default App
