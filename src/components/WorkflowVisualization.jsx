import { CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react'

const WorkflowVisualization = ({ workflowStatus = {} }) => {
  const getStatusIcon = (stepId) => {
    const status = workflowStatus[stepId]
    if (status === 'completed') return <CheckCircle2 className="w-5 h-5 text-green-500" />
    if (status === 'in-progress') return <Clock className="w-5 h-5 text-blue-500" />
    if (status === 'error') return <XCircle className="w-5 h-5 text-red-500" />
    return <AlertCircle className="w-5 h-5 text-slate-400" />
  }

  const getStatusColor = (stepId) => {
    const status = workflowStatus[stepId]
    if (status === 'completed') return 'border-green-500 bg-green-50'
    if (status === 'in-progress') return 'border-blue-500 bg-blue-50'
    if (status === 'error') return 'border-red-500 bg-red-50'
    return 'border-slate-300 bg-white'
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-xl font-bold text-slate-900 mb-6">Workflow Visualization</h2>
      
      <div className="space-y-6">
        {/* Trigger */}
        <div className="flex items-center gap-4">
          <div className={`flex-1 p-4 rounded-lg border-2 ${getStatusColor('trigger')}`}>
            <div className="flex items-center gap-3">
              {getStatusIcon('trigger')}
              <div>
                <h3 className="font-semibold text-slate-900">Trigger</h3>
                <p className="text-sm text-slate-600">Lịch / Sự kiện / Yêu cầu</p>
              </div>
            </div>
          </div>
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
        </div>

        {/* Data Collection */}
        <div className="flex items-center gap-4">
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
          <div className={`flex-1 p-4 rounded-lg border-2 ${getStatusColor('data-collection')}`}>
            <div className="flex items-center gap-3">
              {getStatusIcon('data-collection')}
              <div>
                <h3 className="font-semibold text-slate-900">Thu thập dữ liệu</h3>
                <p className="text-sm text-slate-600">Keyword, Trend, Brief</p>
              </div>
            </div>
          </div>
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
        </div>

        {/* AI Content Generation */}
        <div className="flex items-center gap-4">
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
          <div className={`flex-1 p-4 rounded-lg border-2 ${getStatusColor('ai-generation')}`}>
            <div className="flex items-center gap-3">
              {getStatusIcon('ai-generation')}
              <div>
                <h3 className="font-semibold text-slate-900">AI sinh nội dung</h3>
                <p className="text-sm text-slate-600">Bài viết / Caption / Hashtag</p>
              </div>
            </div>
          </div>
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
        </div>

        {/* Quality Check */}
        <div className="flex items-center gap-4">
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
          <div className={`flex-1 p-4 rounded-lg border-2 ${getStatusColor('quality-check')}`}>
            <div className="flex items-center gap-3">
              {getStatusIcon('quality-check')}
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">Kiểm tra chất lượng</h3>
                <div className="mt-2 flex gap-4">
                  <div className="flex-1 p-2 bg-slate-100 rounded border border-slate-300">
                    <p className="text-xs font-medium text-slate-700">Tự động</p>
                    <p className="text-xs text-slate-600">AI kiểm tra: SEO, ngữ pháp, trùng lặp</p>
                  </div>
                  <div className="flex-1 p-2 bg-slate-100 rounded border border-slate-300">
                    <p className="text-xs font-medium text-slate-700">Thủ công</p>
                    <p className="text-xs text-slate-600">Người duyệt nội dung</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
        </div>

        {/* Meets Requirements Decision */}
        <div className="flex items-center gap-4">
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
          <div className={`flex-1 p-4 rounded-lg border-2 border-dashed ${getStatusColor('requirements-check')}`}>
            <div className="flex items-center gap-3">
              {getStatusIcon('requirements-check')}
              <div>
                <h3 className="font-semibold text-slate-900">Đạt yêu cầu?</h3>
                <div className="mt-2 flex gap-2">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    Có
                  </span>
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">
                    Không (lặp lại)
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
        </div>

        {/* Content Standardization */}
        <div className="flex items-center gap-4">
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
          <div className={`flex-1 p-4 rounded-lg border-2 ${getStatusColor('standardization')}`}>
            <div className="flex items-center gap-3">
              {getStatusIcon('standardization')}
              <div>
                <h3 className="font-semibold text-slate-900">Chuẩn hoá nội dung</h3>
                <p className="text-sm text-slate-600">Format đa kênh</p>
              </div>
            </div>
          </div>
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
        </div>

        {/* Distribution - Split Path */}
        <div className="flex items-start gap-4">
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-24 bg-slate-300"></div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            {/* Website Posting */}
            <div className={`p-4 rounded-lg border-2 ${getStatusColor('website-posting')}`}>
              <div className="flex items-center gap-3 mb-2">
                {getStatusIcon('website-posting')}
                <h3 className="font-semibold text-slate-900">Đăng Website</h3>
              </div>
              <p className="text-sm text-slate-600">CMS / Blog</p>
              <div className="mt-3 p-2 bg-slate-50 rounded">
                <p className="text-xs text-slate-600">Theo dõi: Traffic, SEO</p>
              </div>
            </div>

            {/* Social Media Posting */}
            <div className={`p-4 rounded-lg border-2 ${getStatusColor('social-posting')}`}>
              <div className="flex items-center gap-3 mb-2">
                {getStatusIcon('social-posting')}
                <h3 className="font-semibold text-slate-900">Đăng MXH</h3>
              </div>
              <p className="text-sm text-slate-600">Facebook / Instagram / X / LinkedIn</p>
              <div className="mt-3 p-2 bg-slate-50 rounded">
                <p className="text-xs text-slate-600">Theo dõi: Like, Share, Comment</p>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis & Learn */}
        <div className="flex items-center gap-4">
          <div className="w-8 flex justify-center">
            <div className="w-0.5 h-12 bg-slate-300"></div>
          </div>
          <div className={`flex-1 p-4 rounded-lg border-2 ${getStatusColor('analysis')}`}>
            <div className="flex items-center gap-3">
              {getStatusIcon('analysis')}
              <div>
                <h3 className="font-semibold text-slate-900">Phân tích & học lại</h3>
                <p className="text-sm text-slate-600">Feedback loop về thu thập dữ liệu</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkflowVisualization
