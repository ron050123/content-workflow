# Content Workflow Manager - Complete Setup Summary

## What's Been Created

### Frontend Components

1. **Settings Component** (`src/components/Settings.jsx`)
   - Configure website/CMS settings
   - Configure social media platforms (Facebook, Instagram, Twitter/X, LinkedIn)
   - Save settings to localStorage
   - Each platform has enable/disable toggle and credential fields

2. **Updated WorkflowControlPanel**
   - Now includes distribution settings when triggering workflows
   - Sends website and social media configuration to n8n

3. **Updated PerformanceDashboard**
   - Fetches real data from n8n performance endpoint
   - Refresh button to update metrics
   - Displays website and social media performance

### n8n Workflows (Ready to Import)

All workflows are in `n8n-workflows/` directory:

1. **workflow-trigger.json** - Complete workflow:
   - Data Collection
   - AI Content Generation
   - Quality Check
   - Content Standardization
   - Website Posting (if enabled)
   - Social Media Posting (if enabled)
   - Performance Tracking

2. **workflow-approve.json** - Handles content approval

3. **workflow-reject.json** - Handles content rejection

4. **workflow-status.json** - Returns workflow status

5. **workflow-performance.json** - Returns performance metrics

## Quick Start

### 1. Import n8n Workflows

```bash
# Start n8n
n8n start

# Open http://localhost:5678
# Import each JSON file from n8n-workflows/ folder
# Activate all workflows
```

### 2. Configure Frontend

```bash
# Install dependencies
npm install

# Create .env file
echo "VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook" > .env

# Start dev server
npm run dev
```

### 3. Configure Distribution Settings

1. Open http://localhost:3000
2. Go to **"Settings"** tab
3. Configure:
   - **Website:** Enable, add URL, API endpoint, API key
   - **Social Media:** Enable desired platforms, add credentials
4. Click **"Save Settings"**

### 4. Test Workflow

1. Go to **"Workflow"** tab
2. Fill in form (keywords, trends, brief)
3. Click **"Trigger Workflow"**
4. Check n8n execution logs
5. Go to **"Review"** tab to see generated content
6. Approve/Reject content
7. Check **"Performance"** tab for metrics

## How Distribution Mapping Works

### Settings Structure

Settings are stored in localStorage and sent to n8n when triggering workflows:

```javascript
{
  website: {
    enabled: true/false,
    type: "cms" | "blog",
    url: "https://yourwebsite.com",
    endpoint: "/api/posts",
    apiKey: "...",
    category: "Blog"
  },
  socialMedia: {
    facebook: {
      enabled: true/false,
      pageId: "...",
      accessToken: "...",
      pageName: "..."
    },
    instagram: { ... },
    twitter: { ... },
    linkedin: { ... }
  }
}
```

### Workflow Behavior

1. **Trigger Workflow** receives distribution settings
2. **Content Standardization** formats content for enabled platforms:
   - Website: Full article format
   - Facebook: Post format (5000 chars max)
   - Instagram: Caption format (2200 chars max)
   - Twitter: Tweet format (280 chars max)
   - LinkedIn: Post format (3000 chars max)
3. **Distribution** only posts to enabled platforms
4. **Performance Tracking** tracks metrics for posted platforms

## API Endpoints

All endpoints are under `http://localhost:5678/webhook/`:

- `POST /trigger` - Start workflow
- `POST /approve` - Approve content
- `POST /reject` - Reject content
- `GET /status/:id` - Get workflow status
- `GET /performance` - Get performance metrics

## File Structure

```
content-workflow/
├── src/
│   ├── components/
│   │   ├── Settings.jsx              # NEW: Distribution settings
│   │   ├── WorkflowControlPanel.jsx   # UPDATED: Includes distribution
│   │   ├── PerformanceDashboard.jsx  # UPDATED: Fetches from API
│   │   ├── ContentReview.jsx
│   │   └── WorkflowVisualization.jsx
│   ├── services/
│   │   ├── n8nService.js             # UPDATED: Mock fallback
│   │   └── settingsService.js        # NEW: Settings management
│   └── App.jsx                       # UPDATED: Added Settings tab
├── n8n-workflows/
│   ├── workflow-trigger.json         # Complete workflow
│   ├── workflow-approve.json
│   ├── workflow-reject.json
│   ├── workflow-status.json
│   └── workflow-performance.json
└── Documentation files...
```

## Next Steps for Production

1. **Replace Mock Functions:**
   - Connect real AI API (OpenAI, Anthropic)
   - Connect real CMS API
   - Connect real social media APIs

2. **Add Database:**
   - Store content and status
   - Track performance over time
   - Enable content history

3. **Add Authentication:**
   - Secure API endpoints
   - User authentication
   - API key management

4. **Add Error Handling:**
   - Retry logic
   - Error notifications
   - Failed workflow recovery

5. **Add Scheduling:**
   - Schedule content posting
   - Queue management
   - Timezone handling

## Testing Checklist

- [ ] All n8n workflows imported and activated
- [ ] Frontend connects to n8n webhooks
- [ ] Settings can be saved and loaded
- [ ] Workflow trigger sends distribution settings
- [ ] Content generation works
- [ ] Content review (approve/reject) works
- [ ] Performance metrics display correctly
- [ ] Distribution only posts to enabled platforms

## Troubleshooting

See `N8N_COMPLETE_SETUP.md` for detailed troubleshooting guide.
