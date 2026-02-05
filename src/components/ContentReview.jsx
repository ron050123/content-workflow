import { useState } from 'react'
import { CheckCircle2, XCircle, Eye, FileText } from 'lucide-react'
import { approveContent, rejectContent } from '../services/n8nService'

const ContentReview = ({ pendingContent, onApprove, onReject }) => {
  const [selectedContent, setSelectedContent] = useState(null)
  const [reviewMode, setReviewMode] = useState('manual') // 'manual' or 'automatic'
  const [filterStatus, setFilterStatus] = useState('all') // 'all', 'pending', 'approved', 'rejected'
  
  const filteredContent = pendingContent.filter((content) => {
    if (filterStatus === 'all') return true
    if (filterStatus === 'pending') return !content.reviewStatus
    if (filterStatus === 'approved') return content.reviewStatus === 'approved'
    if (filterStatus === 'rejected') return content.reviewStatus === 'rejected'
    return true
  })

  const handleApprove = async (content) => {
    if (content.reviewStatus === 'approved' || content.reviewStatus === 'rejected') {
      return // Already reviewed
    }
    try {
      const result = await approveContent(content)
      console.log('Content approved and posted:', result)
      onApprove(content.id, result)
      // Show success message
      alert(`Content approved and posted successfully!${result.websitePost?.url ? `\nWordPress URL: ${result.websitePost.url}` : ''}`)
    } catch (error) {
      console.error('Error approving content:', error)
      alert(`Error approving content: ${error.message}`)
    }
  }

  const handleReject = async (content) => {
    if (content.reviewStatus === 'approved' || content.reviewStatus === 'rejected') {
      return // Already reviewed
    }
    try {
      await rejectContent(content.id)
      onReject(content.id)
    } catch (error) {
      console.error('Error rejecting content:', error)
      alert('Error rejecting content')
    }
  }

  if (pendingContent.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <FileText className="w-16 h-16 mx-auto text-slate-400 mb-4" />
        <h2 className="text-xl font-bold text-slate-900 mb-2">No Content</h2>
        <p className="text-slate-600">Generated content will appear here for review.</p>
      </div>
    )
  }

  if (filteredContent.length === 0) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-xl shadow-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">Content Review</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700">Filter:</span>
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All ({pendingContent.length})
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'pending'
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Pending ({pendingContent.filter(c => !c.reviewStatus).length})
            </button>
            <button
              onClick={() => setFilterStatus('approved')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'approved'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Approved ({pendingContent.filter(c => c.reviewStatus === 'approved').length})
            </button>
            <button
              onClick={() => setFilterStatus('rejected')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'rejected'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Rejected ({pendingContent.filter(c => c.reviewStatus === 'rejected').length})
            </button>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <FileText className="w-16 h-16 mx-auto text-slate-400 mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">No {filterStatus === 'all' ? '' : filterStatus} Content</h2>
          <p className="text-slate-600">No content matches the current filter.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Review Mode Toggle and Filters */}
      <div className="bg-white rounded-xl shadow-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900">Content Review</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setReviewMode('automatic')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                reviewMode === 'automatic'
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Automatic (AI Check)
            </button>
            <button
              onClick={() => setReviewMode('manual')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                reviewMode === 'manual'
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Manual Review
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-700">Filter:</span>
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'all'
                ? 'bg-primary-100 text-primary-700'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All ({pendingContent.length})
          </button>
          <button
            onClick={() => setFilterStatus('pending')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'pending'
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Pending ({pendingContent.filter(c => !c.reviewStatus).length})
          </button>
          <button
            onClick={() => setFilterStatus('approved')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'approved'
                ? 'bg-green-100 text-green-700'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Approved ({pendingContent.filter(c => c.reviewStatus === 'approved').length})
          </button>
          <button
            onClick={() => setFilterStatus('rejected')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'rejected'
                ? 'bg-red-100 text-red-700'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Rejected ({pendingContent.filter(c => c.reviewStatus === 'rejected').length})
          </button>
        </div>
      </div>

      {/* Content List */}
      <div className="grid gap-4">
        {filteredContent.map((content) => {
          const isApproved = content.reviewStatus === 'approved'
          const isRejected = content.reviewStatus === 'rejected'
          const isReviewed = isApproved || isRejected
          
          return (
            <div
              key={content.id}
              className={`rounded-xl shadow-lg p-6 hover:shadow-xl transition-all ${
                isApproved
                  ? 'bg-green-50 border-2 border-green-300'
                  : isRejected
                  ? 'bg-red-50 border-2 border-red-300'
                  : 'bg-white border-2 border-transparent'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <FileText className={`w-5 h-5 ${
                      isApproved ? 'text-green-600' : isRejected ? 'text-red-600' : 'text-primary-600'
                    }`} />
                    <h3 className="text-lg font-semibold text-slate-900">{content.title}</h3>
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                      {content.type}
                    </span>
                    {isApproved && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        Approved
                      </span>
                    )}
                    {isRejected && (
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium flex items-center gap-1">
                        <XCircle className="w-3 h-3" />
                        Rejected
                      </span>
                    )}
                  </div>
                  {isApproved && content.websitePost?.url && (
                    <div className="mb-2">
                      <a
                        href={content.websitePost.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-green-600 hover:text-green-700 underline"
                      >
                        View WordPress Post →
                      </a>
                    </div>
                  )}
                <p className="text-sm text-slate-600 mb-2">
                  Keywords: {content.keywords}
                </p>
                <div className="mt-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-slate-700 whitespace-pre-wrap">{content.content}</p>
                </div>
              </div>
            </div>

            {/* Review Actions */}
            <div className={`flex items-center gap-4 pt-4 border-t ${
              isApproved ? 'border-green-200' : isRejected ? 'border-red-200' : 'border-slate-200'
            }`}>
              <button
                onClick={() => setSelectedContent(content)}
                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>View Details</span>
              </button>
              <div className="flex-1"></div>
              {isReviewed ? (
                <div className="text-sm text-slate-500">
                  {isApproved && content.approvedAt && (
                    <span>Approved {new Date(content.approvedAt).toLocaleString()}</span>
                  )}
                  {isRejected && content.rejectedAt && (
                    <span>Rejected {new Date(content.rejectedAt).toLocaleString()}</span>
                  )}
                </div>
              ) : (
                <>
                  <button
                    onClick={() => handleReject(content)}
                    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                  <button
                    onClick={() => handleApprove(content)}
                    className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )
        })}
      </div>

      {/* Content Detail Modal */}
      {selectedContent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">{selectedContent.title}</h3>
                <button
                  onClick={() => setSelectedContent(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-slate-700">Type</label>
                  <p className="text-slate-900">{selectedContent.type}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Keywords</label>
                  <p className="text-slate-900">{selectedContent.keywords}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">Content</label>
                  <div className="mt-2 p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <p className="text-slate-700 whitespace-pre-wrap">{selectedContent.content}</p>
                  </div>
                </div>
              </div>
              {selectedContent.reviewStatus === 'approved' && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700">
                    <strong>Status:</strong> Approved
                    {selectedContent.approvedAt && (
                      <span className="ml-2">on {new Date(selectedContent.approvedAt).toLocaleString()}</span>
                    )}
                  </p>
                  {selectedContent.websitePost?.url && (
                    <a
                      href={selectedContent.websitePost.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-green-600 hover:text-green-700 underline mt-2 inline-block"
                    >
                      View WordPress Post →
                    </a>
                  )}
                </div>
              )}
              {selectedContent.reviewStatus === 'rejected' && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-700">
                    <strong>Status:</strong> Rejected
                    {selectedContent.rejectedAt && (
                      <span className="ml-2">on {new Date(selectedContent.rejectedAt).toLocaleString()}</span>
                    )}
                  </p>
                </div>
              )}
              {!selectedContent.reviewStatus && (
                <div className="mt-6 flex gap-4 justify-end">
                  <button
                    onClick={() => {
                      handleReject(selectedContent)
                      setSelectedContent(null)
                    }}
                    className="px-6 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => {
                      handleApprove(selectedContent)
                      setSelectedContent(null)
                    }}
                    className="px-6 py-2 bg-green-50 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                  >
                    Approve
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ContentReview
