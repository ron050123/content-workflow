import { useState, useEffect } from 'react'
import { Play, Calendar, Zap, FileText } from 'lucide-react'
import { triggerWorkflow } from '../services/n8nService'
import { getSettings } from '../services/settingsService'

const WorkflowControlPanel = ({ onStatusUpdate, onContentGenerated }) => {
  const [triggerType, setTriggerType] = useState('manual')
  const [formData, setFormData] = useState({
    keywords: '',
    trends: '',
    brief: '',
    contentType: 'article',
    scheduleDate: '',
    scheduleTime: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [distributionSettings, setDistributionSettings] = useState(null)

  useEffect(() => {
    const settings = getSettings()
    setDistributionSettings(settings)
  }, [])

  const handleTrigger = async () => {
    setIsLoading(true)
    onStatusUpdate({ trigger: 'in-progress' })

    try {
      const response = await triggerWorkflow({
        type: triggerType,
        data: {
          keywords: formData.keywords.split(',').map(k => k.trim()),
          trends: formData.trends.split(',').map(t => t.trim()),
          brief: formData.brief,
          contentType: formData.contentType,
          schedule: triggerType === 'schedule' ? {
            date: formData.scheduleDate,
            time: formData.scheduleTime,
          } : null,
          distribution: distributionSettings ? {
            website: distributionSettings.website,
            socialMedia: distributionSettings.socialMedia,
          } : null,
        },
      })

      // Simulate workflow progression
      setTimeout(() => onStatusUpdate({ trigger: 'completed', 'data-collection': 'in-progress' }), 500)
      setTimeout(() => onStatusUpdate({ 'data-collection': 'completed', 'ai-generation': 'in-progress' }), 1500)
      setTimeout(() => {
        onStatusUpdate({ 'ai-generation': 'completed', 'quality-check': 'in-progress' })
        setTimeout(() => {
          onStatusUpdate({ 'quality-check': 'completed', 'standardization': 'in-progress' })
          setTimeout(() => {
            onStatusUpdate({ 'standardization': 'completed' })
            // Use response from n8n or create content structure
            const generatedContent = response.id ? {
              ...response,
              // Ensure formats and distribution are included
              formats: response.formats || {
                website: distributionSettings?.website?.enabled ? {
                  title: response.title || `Generated ${formData.contentType}`,
                  body: response.content || 'Sample content...',
                  metaDescription: (response.content || 'Sample content...').substring(0, 160),
                  tags: formData.keywords.split(',').map(k => k.trim()),
                  category: distributionSettings?.website?.category || '1'
                } : null,
                socialMedia: {}
              },
              distribution: response.distribution || distributionSettings || null,
              status: 'pending-review'
            } : {
              id: Date.now().toString(),
              type: formData.contentType,
              title: `Generated ${formData.contentType}`,
              content: response.content || `Sample generated content based on:\n\nKeywords: ${formData.keywords}\n\nBrief: ${formData.brief}`,
              keywords: formData.keywords,
              status: 'pending-review',
              formats: {
                website: distributionSettings?.website?.enabled ? {
                  title: `Generated ${formData.contentType}`,
                  body: response.content || 'Sample content...',
                  metaDescription: (response.content || 'Sample content...').substring(0, 160),
                  tags: formData.keywords.split(',').map(k => k.trim()),
                  category: distributionSettings?.website?.category || '1'
                } : null,
                socialMedia: {}
              },
              distribution: distributionSettings || null
            }
            onContentGenerated(generatedContent)
          }, 500)
        }, 500)
      }, 500)

      alert('Workflow triggered successfully!')
    } catch (error) {
      console.error('Error triggering workflow:', error)
      onStatusUpdate({ trigger: 'error' })
      alert('Error triggering workflow. Please check n8n configuration.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-slate-900 mb-6">Trigger Workflow</h2>

      {/* Trigger Type Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-3">
          Trigger Type
        </label>
        <div className="grid grid-cols-3 gap-4">
          <button
            onClick={() => setTriggerType('manual')}
            className={`p-4 rounded-lg border-2 transition-all ${
              triggerType === 'manual'
                ? 'border-primary-500 bg-primary-50'
                : 'border-slate-300 hover:border-slate-400'
            }`}
          >
            <Zap className="w-6 h-6 mx-auto mb-2 text-primary-600" />
            <span className="font-medium text-slate-900">Manual</span>
          </button>
          <button
            onClick={() => setTriggerType('schedule')}
            className={`p-4 rounded-lg border-2 transition-all ${
              triggerType === 'schedule'
                ? 'border-primary-500 bg-primary-50'
                : 'border-slate-300 hover:border-slate-400'
            }`}
          >
            <Calendar className="w-6 h-6 mx-auto mb-2 text-primary-600" />
            <span className="font-medium text-slate-900">Schedule</span>
          </button>
          <button
            onClick={() => setTriggerType('event')}
            className={`p-4 rounded-lg border-2 transition-all ${
              triggerType === 'event'
                ? 'border-primary-500 bg-primary-50'
                : 'border-slate-300 hover:border-slate-400'
            }`}
          >
            <Zap className="w-6 h-6 mx-auto mb-2 text-primary-600" />
            <span className="font-medium text-slate-900">Event</span>
          </button>
        </div>
      </div>

      {/* Data Collection Form */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Keywords (comma-separated)
          </label>
          <input
            type="text"
            value={formData.keywords}
            onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
            placeholder="keyword1, keyword2, keyword3"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Trends (comma-separated)
          </label>
          <input
            type="text"
            value={formData.trends}
            onChange={(e) => setFormData({ ...formData, trends: e.target.value })}
            placeholder="trend1, trend2"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Brief
          </label>
          <textarea
            value={formData.brief}
            onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
            placeholder="Content brief and requirements..."
            rows="4"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Content Type
          </label>
          <select
            value={formData.contentType}
            onChange={(e) => setFormData({ ...formData, contentType: e.target.value })}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="article">Article / Bài viết</option>
            <option value="caption">Caption</option>
            <option value="hashtag">Hashtag</option>
          </select>
        </div>

        {triggerType === 'schedule' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Schedule Date
              </label>
              <input
                type="date"
                value={formData.scheduleDate}
                onChange={(e) => setFormData({ ...formData, scheduleDate: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Schedule Time
              </label>
              <input
                type="time"
                value={formData.scheduleTime}
                onChange={(e) => setFormData({ ...formData, scheduleTime: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>
        )}
      </div>

      {/* Trigger Button */}
      <button
        onClick={handleTrigger}
        disabled={isLoading || !formData.keywords || !formData.brief}
        className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Triggering...</span>
          </>
        ) : (
          <>
            <Play className="w-5 h-5" />
            <span>Trigger Workflow</span>
          </>
        )}
      </button>
    </div>
  )
}

export default WorkflowControlPanel
