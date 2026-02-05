import axios from 'axios'

// Configure your n8n webhook base URL here
// Each workflow webhook path will be appended to this base URL
// Example: http://localhost:5678/webhook (then /trigger, /approve, etc.)
const N8N_WEBHOOK_BASE_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || 'http://localhost:5678/webhook'

/**
 * Trigger the workflow with initial data
 * @param {Object} data - Workflow trigger data
 * @returns {Promise} API response
 */
export const triggerWorkflow = async (data) => {
  try {
    const response = await axios.post(`${N8N_WEBHOOK_BASE_URL}/trigger`, data, {
      headers: {
        'Content-Type': 'application/json',
      },
    })
    return response.data
  } catch (error) {
    console.error('Error triggering workflow:', error)
    // Return mock data if n8n is not available (for testing)
    if (error.code === 'ECONNREFUSED' || error.response?.status === 404) {
      console.warn('n8n webhook not available, returning mock data')
      return {
        id: Date.now().toString(),
        type: data.data?.contentType || 'article',
        title: `Generated ${data.data?.contentType || 'article'}`,
        content: `Mock content for testing. Keywords: ${data.data?.keywords?.join(', ') || 'N/A'}. Brief: ${data.data?.brief || 'N/A'}`,
        keywords: data.data?.keywords?.join(', ') || '',
        status: 'pending-review',
        createdAt: new Date().toISOString(),
      }
    }
    throw error
  }
}

/**
 * Approve content (sends approval to n8n)
 * @param {Object} content - Full content object to approve (includes formats, distribution, etc.)
 * @returns {Promise} API response
 */
export const approveContent = async (content) => {
  try {
    const response = await axios.post(
      `${N8N_WEBHOOK_BASE_URL}/approve`,
      { 
        contentId: content.id,
        content: content, // Send full content object so approve workflow can post
        status: 'approved' 
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
    return response.data
  } catch (error) {
    console.error('Error approving content:', error)
    // Return mock success if n8n not available
    if (error.code === 'ECONNREFUSED' || error.response?.status === 404) {
      console.warn('n8n approve webhook not available, returning mock success')
      return {
        contentId: content.id,
        status: 'approved',
        message: 'Content approved (mock - n8n not available)'
      }
    }
    throw error
  }
}

/**
 * Reject content (sends rejection to n8n)
 * @param {string} contentId - Content ID to reject
 * @returns {Promise} API response
 */
export const rejectContent = async (contentId) => {
  try {
    const response = await axios.post(
      `${N8N_WEBHOOK_BASE_URL}/reject`,
      { contentId, status: 'rejected' },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
    return response.data
  } catch (error) {
    console.error('Error rejecting content:', error)
    throw error
  }
}

/**
 * Get workflow status
 * @param {string} workflowId - Workflow execution ID
 * @returns {Promise} API response
 */
export const getWorkflowStatus = async (workflowId) => {
  try {
    const response = await axios.get(`${N8N_WEBHOOK_BASE_URL}/status/${workflowId}`)
    return response.data
  } catch (error) {
    console.error('Error getting workflow status:', error)
    throw error
  }
}

/**
 * Get performance metrics
 * @returns {Promise} API response
 */
export const getPerformanceMetrics = async () => {
  try {
    const response = await axios.get(`${N8N_WEBHOOK_BASE_URL}/performance`)
    return response.data
  } catch (error) {
    console.error('Error getting performance metrics:', error)
    throw error
  }
}
