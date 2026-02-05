# Quick Start Guide

## Prerequisites

1. **n8n is running** at http://localhost:5678
2. **Webhook workflow is active** at `http://localhost:5678/webhook/trigger`

## Setup Steps

### 1. Configure Environment

Create a `.env` file in the project root:

```env
VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook
```

**Note:** The base URL is `http://localhost:5678/webhook` (without the `/trigger` part). The frontend will automatically append `/trigger`, `/approve`, `/reject`, etc.

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The app will open at http://localhost:3000

### 4. Test the Integration

1. **Open the app** in your browser (http://localhost:3000)

2. **Go to "Workflow" tab**

3. **Fill in the form:**
   - Keywords: `react, n8n, automation`
   - Trends: `ai, workflow`
   - Brief: `Create a test article about workflow automation`
   - Content Type: `Article`

4. **Click "Trigger Workflow"**

5. **Check n8n execution logs:**
   - Go to http://localhost:5678
   - Click "Executions" in the sidebar
   - You should see the webhook request

6. **Check the frontend:**
   - After triggering, go to "Review" tab
   - You should see generated content (if your n8n workflow returns it)

## Expected Webhook Structure

Your n8n webhook should receive this payload:

```json
{
  "type": "manual",
  "data": {
    "keywords": ["react", "n8n", "automation"],
    "trends": ["ai", "workflow"],
    "brief": "Create a test article about workflow automation",
    "contentType": "article",
    "schedule": null
  }
}
```

And should return something like:

```json
{
  "id": "1234567890",
  "type": "article",
  "title": "Generated article - 1/1/2024",
  "content": "Sample content...",
  "keywords": "react, n8n, automation",
  "status": "pending-review",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Troubleshooting

### "Network Error" or "Connection Refused"

- **Check n8n is running:** Open http://localhost:5678
- **Check webhook is active:** In n8n, make sure the workflow toggle is ON (green)
- **Check URL:** Verify `.env` has correct `VITE_N8N_WEBHOOK_URL`

### "404 Not Found"

- **Check webhook path:** Make sure your n8n webhook path is exactly `trigger` (not `/trigger` or `webhook/trigger`)
- **Check workflow is active:** Toggle must be ON

### CORS Errors

If you see CORS errors in browser console:
- Add CORS headers in your n8n webhook response
- Or configure n8n to allow CORS (in n8n settings)

### Content Not Appearing

- **Check n8n execution:** See if the webhook received the request
- **Check response format:** Make sure n8n returns JSON with the expected structure
- **Check browser console:** Look for any JavaScript errors

## Next Steps

Once basic trigger works:
1. Create additional webhooks for `/approve`, `/reject`, `/performance`
2. Add real content generation logic
3. Connect to actual APIs (OpenAI, social media, etc.)
4. Add database storage for content and metrics
