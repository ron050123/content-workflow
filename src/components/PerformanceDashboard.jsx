import { useState, useEffect } from 'react'
import { TrendingUp, Eye, Heart, Share2, MessageCircle, BarChart3, RefreshCw } from 'lucide-react'
import { getPerformanceMetrics } from '../services/n8nService'

const PerformanceDashboard = () => {
  const [websiteStats, setWebsiteStats] = useState({
    traffic: 12500,
    trafficChange: 12.5,
    seoScore: 85,
    seoChange: 5,
  })
  const [socialStats, setSocialStats] = useState({
    facebook: {
      likes: 1250,
      shares: 320,
      comments: 89,
      reach: 8500,
    },
    instagram: {
      likes: 2100,
      shares: 450,
      comments: 156,
      reach: 12000,
    },
    twitter: {
      likes: 890,
      shares: 234,
      comments: 67,
      reach: 5600,
    },
    linkedin: {
      likes: 450,
      shares: 120,
      comments: 34,
      reach: 3200,
    },
  })
  const [isLoading, setIsLoading] = useState(false)

  const fetchPerformance = async () => {
    setIsLoading(true)
    try {
      const data = await getPerformanceMetrics()
      if (data.website) {
        setWebsiteStats(data.website)
      }
      if (data.socialMedia) {
        setSocialStats(data.socialMedia)
      }
    } catch (error) {
      console.error('Error fetching performance metrics:', error)
      // Keep default values on error
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchPerformance()
  }, [])

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-slate-900">Performance Dashboard</h2>
          </div>
          <button
            onClick={fetchPerformance}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Website Performance */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Website Performance</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-blue-700">Traffic</span>
                <Eye className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-blue-900">
                  {websiteStats.traffic.toLocaleString()}
                </span>
                <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +{websiteStats.trafficChange}%
                </span>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-green-700">SEO Score</span>
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-green-900">
                  {websiteStats.seoScore}
                </span>
                <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  +{websiteStats.seoChange}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Performance */}
        <div>
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Social Media Performance</h3>
          <div className="grid grid-cols-2 gap-4">
            {/* Facebook */}
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-3">Facebook</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-slate-700">Likes</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.facebook.likes.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-slate-700">Shares</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.facebook.shares.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-slate-700">Comments</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.facebook.comments.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-blue-200">
                  <span className="text-sm font-medium text-blue-700">Reach</span>
                  <span className="font-bold text-blue-900">{socialStats.facebook.reach.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Instagram */}
            <div className="p-4 bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg border border-pink-200">
              <h4 className="font-semibold text-pink-900 mb-3">Instagram</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-slate-700">Likes</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.instagram.likes.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-slate-700">Shares</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.instagram.shares.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-slate-700">Comments</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.instagram.comments.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-pink-200">
                  <span className="text-sm font-medium text-pink-700">Reach</span>
                  <span className="font-bold text-pink-900">{socialStats.instagram.reach.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Twitter/X */}
            <div className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-3">Twitter / X</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-slate-700">Likes</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.twitter.likes.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-slate-700">Retweets</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.twitter.shares.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-slate-700">Replies</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.twitter.comments.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <span className="text-sm font-medium text-slate-700">Reach</span>
                  <span className="font-bold text-slate-900">{socialStats.twitter.reach.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg border border-indigo-200">
              <h4 className="font-semibold text-indigo-900 mb-3">LinkedIn</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-sm text-slate-700">Likes</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.linkedin.likes.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-slate-700">Shares</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.linkedin.shares.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-slate-700">Comments</span>
                  </div>
                  <span className="font-medium text-slate-900">{socialStats.linkedin.comments.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-indigo-200">
                  <span className="text-sm font-medium text-indigo-700">Reach</span>
                  <span className="font-bold text-indigo-900">{socialStats.linkedin.reach.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PerformanceDashboard
