import { useState, useEffect } from 'react'
import { Save, Globe, Facebook, Instagram, Twitter, Linkedin, Plus, Trash2 } from 'lucide-react'
import { saveSettings, getSettings } from '../services/settingsService'

const Settings = () => {
  const [settings, setSettings] = useState({
    website: {
      enabled: false,
      type: 'cms', // 'cms' or 'blog'
      url: '',
      apiKey: '', // WordPress username
      apiToken: '', // WordPress application password
      endpoint: '',
      category: '',
    },
    socialMedia: {
      facebook: {
        enabled: false,
        pageId: '',
        accessToken: '',
        pageName: '',
      },
      instagram: {
        enabled: false,
        accountId: '',
        accessToken: '',
        accountName: '',
      },
      twitter: {
        enabled: false,
        apiKey: '',
        apiSecret: '',
        accessToken: '',
        accessTokenSecret: '',
        username: '',
      },
      linkedin: {
        enabled: false,
        companyId: '',
        accessToken: '',
        companyName: '',
      },
    },
  })

  const [isSaving, setIsSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState('')

  useEffect(() => {
    // Load saved settings
    const saved = getSettings()
    if (saved) {
      setSettings(saved)
    }
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    setSaveStatus('')
    try {
      saveSettings(settings)
      setSaveStatus('Settings saved successfully!')
      setTimeout(() => setSaveStatus(''), 3000)
    } catch (error) {
      setSaveStatus('Error saving settings')
    } finally {
      setIsSaving(false)
    }
  }

  const updateWebsite = (field, value) => {
    setSettings({
      ...settings,
      website: {
        ...settings.website,
        [field]: value,
      },
    })
  }

  const updateSocialMedia = (platform, field, value) => {
    setSettings({
      ...settings,
      socialMedia: {
        ...settings.socialMedia,
        [platform]: {
          ...settings.socialMedia[platform],
          [field]: value,
        },
      },
    })
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Distribution Settings</h2>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
        {saveStatus && (
          <div className={`mb-4 p-3 rounded-lg ${
            saveStatus.includes('Error') ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
          }`}>
            {saveStatus}
          </div>
        )}

        {/* Website Configuration */}
        <div className="mb-8 p-4 border border-slate-200 rounded-lg">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-5 h-5 text-primary-600" />
            <h3 className="text-lg font-semibold text-slate-900">Website / CMS</h3>
            <label className="ml-auto flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.website.enabled}
                onChange={(e) => updateWebsite('enabled', e.target.checked)}
                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
              />
              <span className="text-sm text-slate-700">Enable</span>
            </label>
          </div>

          {settings.website.enabled && (
            <div className="space-y-4 pl-8">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Type
                </label>
                <select
                  value={settings.website.type}
                  onChange={(e) => updateWebsite('type', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="cms">CMS (WordPress, Contentful, etc.)</option>
                  <option value="blog">Blog Platform</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Website URL
                </label>
                <input
                  type="url"
                  value={settings.website.url}
                  onChange={(e) => updateWebsite('url', e.target.value)}
                  placeholder="https://yourwebsite.com"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  API Endpoint
                </label>
                <input
                  type="text"
                  value={settings.website.endpoint}
                  onChange={(e) => updateWebsite('endpoint', e.target.value)}
                  placeholder="/wp-json/wp/v2/posts (WordPress) or /api/posts"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <p className="mt-1 text-xs text-slate-500">
                  For WordPress: Use <code className="bg-slate-100 px-1 rounded">/wp-json/wp/v2/posts</code> for posts or <code className="bg-slate-100 px-1 rounded">/wp-json/wp/v2/pages</code> for pages
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  WordPress Username
                </label>
                <input
                  type="text"
                  value={settings.website.apiKey}
                  onChange={(e) => updateWebsite('apiKey', e.target.value)}
                  placeholder="Your WordPress username"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Application Password
                </label>
                <input
                  type="password"
                  value={settings.website.apiToken || ''}
                  onChange={(e) => updateWebsite('apiToken', e.target.value)}
                  placeholder="WordPress Application Password (xxxx xxxx xxxx...)"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Create in WordPress: Users → Your Profile → Application Passwords
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Category ID or Name
                </label>
                <input
                  type="text"
                  value={settings.website.category}
                  onChange={(e) => updateWebsite('category', e.target.value)}
                  placeholder="5 (for News category ID) or 'News'"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <p className="mt-1 text-xs text-slate-500">
                  For WordPress: Use category ID (e.g., 5) or name (e.g., "News"). Find ID in Posts → Categories → hover over category.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Social Media Configuration */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Social Media Platforms</h3>

          {/* Facebook */}
          <div className="p-4 border border-slate-200 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Facebook className="w-5 h-5 text-blue-600" />
              <h4 className="font-semibold text-slate-900">Facebook</h4>
              <label className="ml-auto flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.socialMedia.facebook.enabled}
                  onChange={(e) => updateSocialMedia('facebook', 'enabled', e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-slate-700">Enable</span>
              </label>
            </div>

            {settings.socialMedia.facebook.enabled && (
              <div className="space-y-3 pl-8">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Page Name
                  </label>
                  <input
                    type="text"
                    value={settings.socialMedia.facebook.pageName}
                    onChange={(e) => updateSocialMedia('facebook', 'pageName', e.target.value)}
                    placeholder="My Facebook Page"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Page ID
                  </label>
                  <input
                    type="text"
                    value={settings.socialMedia.facebook.pageId}
                    onChange={(e) => updateSocialMedia('facebook', 'pageId', e.target.value)}
                    placeholder="123456789"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Access Token
                  </label>
                  <input
                    type="password"
                    value={settings.socialMedia.facebook.accessToken}
                    onChange={(e) => updateSocialMedia('facebook', 'accessToken', e.target.value)}
                    placeholder="EAABwzLix..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Instagram */}
          <div className="p-4 border border-slate-200 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Instagram className="w-5 h-5 text-pink-600" />
              <h4 className="font-semibold text-slate-900">Instagram</h4>
              <label className="ml-auto flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.socialMedia.instagram.enabled}
                  onChange={(e) => updateSocialMedia('instagram', 'enabled', e.target.checked)}
                  className="w-4 h-4 text-pink-600 rounded focus:ring-pink-500"
                />
                <span className="text-sm text-slate-700">Enable</span>
              </label>
            </div>

            {settings.socialMedia.instagram.enabled && (
              <div className="space-y-3 pl-8">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Account Name
                  </label>
                  <input
                    type="text"
                    value={settings.socialMedia.instagram.accountName}
                    onChange={(e) => updateSocialMedia('instagram', 'accountName', e.target.value)}
                    placeholder="@myaccount"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Account ID
                  </label>
                  <input
                    type="text"
                    value={settings.socialMedia.instagram.accountId}
                    onChange={(e) => updateSocialMedia('instagram', 'accountId', e.target.value)}
                    placeholder="17841405309211844"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Access Token
                  </label>
                  <input
                    type="password"
                    value={settings.socialMedia.instagram.accessToken}
                    onChange={(e) => updateSocialMedia('instagram', 'accessToken', e.target.value)}
                    placeholder="IGQWRN..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Twitter/X */}
          <div className="p-4 border border-slate-200 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Twitter className="w-5 h-5 text-slate-900" />
              <h4 className="font-semibold text-slate-900">Twitter / X</h4>
              <label className="ml-auto flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.socialMedia.twitter.enabled}
                  onChange={(e) => updateSocialMedia('twitter', 'enabled', e.target.checked)}
                  className="w-4 h-4 text-slate-900 rounded focus:ring-slate-500"
                />
                <span className="text-sm text-slate-700">Enable</span>
              </label>
            </div>

            {settings.socialMedia.twitter.enabled && (
              <div className="space-y-3 pl-8">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={settings.socialMedia.twitter.username}
                    onChange={(e) => updateSocialMedia('twitter', 'username', e.target.value)}
                    placeholder="@myaccount"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    API Key
                  </label>
                  <input
                    type="password"
                    value={settings.socialMedia.twitter.apiKey}
                    onChange={(e) => updateSocialMedia('twitter', 'apiKey', e.target.value)}
                    placeholder="Your Twitter API Key"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    API Secret
                  </label>
                  <input
                    type="password"
                    value={settings.socialMedia.twitter.apiSecret}
                    onChange={(e) => updateSocialMedia('twitter', 'apiSecret', e.target.value)}
                    placeholder="Your Twitter API Secret"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Access Token
                  </label>
                  <input
                    type="password"
                    value={settings.socialMedia.twitter.accessToken}
                    onChange={(e) => updateSocialMedia('twitter', 'accessToken', e.target.value)}
                    placeholder="Your Access Token"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Access Token Secret
                  </label>
                  <input
                    type="password"
                    value={settings.socialMedia.twitter.accessTokenSecret}
                    onChange={(e) => updateSocialMedia('twitter', 'accessTokenSecret', e.target.value)}
                    placeholder="Your Access Token Secret"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-slate-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* LinkedIn */}
          <div className="p-4 border border-slate-200 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Linkedin className="w-5 h-5 text-blue-700" />
              <h4 className="font-semibold text-slate-900">LinkedIn</h4>
              <label className="ml-auto flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.socialMedia.linkedin.enabled}
                  onChange={(e) => updateSocialMedia('linkedin', 'enabled', e.target.checked)}
                  className="w-4 h-4 text-blue-700 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-slate-700">Enable</span>
              </label>
            </div>

            {settings.socialMedia.linkedin.enabled && (
              <div className="space-y-3 pl-8">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={settings.socialMedia.linkedin.companyName}
                    onChange={(e) => updateSocialMedia('linkedin', 'companyName', e.target.value)}
                    placeholder="My Company"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Company ID
                  </label>
                  <input
                    type="text"
                    value={settings.socialMedia.linkedin.companyId}
                    onChange={(e) => updateSocialMedia('linkedin', 'companyId', e.target.value)}
                    placeholder="12345678"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Access Token
                  </label>
                  <input
                    type="password"
                    value={settings.socialMedia.linkedin.accessToken}
                    onChange={(e) => updateSocialMedia('linkedin', 'accessToken', e.target.value)}
                    placeholder="Your LinkedIn Access Token"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
