// Settings service to manage distribution configurations
const SETTINGS_KEY = 'content-workflow-settings'

export const saveSettings = (settings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    return true
  } catch (error) {
    console.error('Error saving settings:', error)
    throw error
  }
}

export const getSettings = () => {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (error) {
    console.error('Error loading settings:', error)
    return null
  }
}

export const getEnabledPlatforms = () => {
  const settings = getSettings()
  if (!settings) return { website: false, socialMedia: [] }

  const enabled = {
    website: settings.website?.enabled || false,
    socialMedia: [],
  }

  if (settings.socialMedia) {
    Object.entries(settings.socialMedia).forEach(([platform, config]) => {
      if (config.enabled) {
        enabled.socialMedia.push(platform)
      }
    })
  }

  return enabled
}
