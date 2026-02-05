# Complete n8n Workflow Setup Guide

This guide shows you how to import and configure all workflows needed to test the Content Workflow Manager frontend.

## Workflow Files

All workflow JSON files are located in the `n8n-workflows/` directory:

1. **workflow-trigger.json** - Main workflow for content creation and distribution
2. **workflow-approve.json** - Handles content approval
3. **workflow-reject.json** - Handles content rejection
4. **workflow-status.json** - Returns workflow execution status
5. **workflow-performance.json** - Returns performance metrics

## Import All Workflows

### Method 1: Import via n8n UI

1. **Start n8n:**
   ```bash
   n8n start
   ```

2. **Open n8n:** http://localhost:5678

3. **For each workflow file:**
   - Click **"Workflows"** → **"Add Workflow"**
   - Click **three dots menu (⋮)** → **"Import from File"**
   - Select the JSON file from `n8n-workflows/` folder
   - Click **"Import"**
   - **Activate** the workflow (toggle switch)

### Method 2: Import via n8n CLI

```bash
# Import all workflows at once
for file in n8n-workflows/*.json; do
  n8n import:workflow --file="$file"
done
```

## Workflow Details

### 1. Trigger Workflow (`/webhook/trigger`)

**Path:** `trigger`

**Receives:**
```json
{
  "type": "manual|schedule|event",
  "data": {
    "keywords": ["keyword1", "keyword2"],
    "trends": ["trend1"],
    "brief": "Content brief...",
    "contentType": "article|caption|hashtag",
    "distribution": {
      "website": {
        "enabled": true,
        "type": "cms",
        "url": "https://yourwebsite.com",
        "endpoint": "/api/posts",
        "apiKey": "...",
        "category": "Blog"
      },
      "socialMedia": {
        "facebook": { "enabled": true, "pageId": "...", "accessToken": "..." },
        "instagram": { "enabled": true, "accountId": "...", "accessToken": "..." },
        "twitter": { "enabled": true, "apiKey": "...", "accessToken": "..." },
        "linkedin": { "enabled": true, "companyId": "...", "accessToken": "..." }
      }
    }
  }
}
```

**Returns:** Generated content with distribution status

**Steps:**
1. Data Collection
2. AI Content Generation
3. Quality Check
4. Decision (Meets Requirements?)
5. Content Standardization
6. Website Posting (if enabled)
7. Social Media Posting (if enabled)
8. Performance Tracking
9. Response

### 2. Approve Workflow (`/webhook/approve`)

**Path:** `approve`

**Receives:**
```json
{
  "contentId": "1234567890",
  "status": "approved"
}
```

**Returns:**
```json
{
  "contentId": "1234567890",
  "status": "approved",
  "approvedAt": "2024-01-01T00:00:00.000Z",
  "message": "Content approved..."
}
```

### 3. Reject Workflow (`/webhook/reject`)

**Path:** `reject`

**Receives:**
```json
{
  "contentId": "1234567890",
  "status": "rejected"
}
```

**Returns:**
```json
{
  "contentId": "1234567890",
  "status": "rejected",
  "rejectedAt": "2024-01-01T00:00:00.000Z",
  "message": "Content rejected...",
  "regenerate": true
}
```

### 4. Status Workflow (`/webhook/status/:id`)

**Path:** `status/:id` (GET)

**Returns:**
```json
{
  "workflowId": "wf_1234567890",
  "status": "completed",
  "currentStep": "distribution",
  "progress": 100,
  "startedAt": "2024-01-01T00:00:00.000Z",
  "completedAt": "2024-01-01T01:00:00.000Z",
  "steps": {
    "trigger": "completed",
    "dataCollection": "completed",
    "aiGeneration": "completed",
    "qualityCheck": "completed",
    "standardization": "completed",
    "distribution": "completed",
    "performanceTracking": "completed"
  }
}
```

### 5. Performance Workflow (`/webhook/performance`)

**Path:** `performance` (GET)

**Returns:**
```json
{
  "website": {
    "traffic": 12500,
    "trafficChange": 12.5,
    "seoScore": 85,
    "seoChange": 5
  },
  "socialMedia": {
    "facebook": {
      "likes": 1250,
      "shares": 320,
      "comments": 89,
      "reach": 8500
    },
    "instagram": { ... },
    "twitter": { ... },
    "linkedin": { ... }
  },
  "lastUpdated": "2024-01-01T00:00:00.000Z"
}
```

## Testing the Complete Setup

### 1. Configure Settings in Frontend

1. Start frontend: `npm run dev`
2. Go to **"Settings"** tab
3. Configure:
   - **Website:** Enable and add URL, API endpoint, API key
   - **Social Media:** Enable desired platforms and add credentials
4. Click **"Save Settings"**

### 2. Test Workflow Trigger

1. Go to **"Workflow"** tab
2. Fill in form:
   - Keywords: `react, n8n, automation`
   - Trends: `ai, workflow`
   - Brief: `Create a test article`
   - Content Type: `Article`
3. Click **"Trigger Workflow"**
4. Check n8n execution logs

### 3. Test Content Review

1. After triggering, go to **"Review"** tab
2. You should see generated content
3. Click **"Approve"** or **"Reject"**
4. Check n8n execution logs for approve/reject workflows

### 4. Test Performance Dashboard

1. Go to **"Performance"** tab
2. Should display metrics from performance workflow

## Production Enhancements

### Replace Mock Functions with Real Integrations

1. **AI Content Generation:**
   - Add OpenAI node or HTTP Request to AI API
   - Replace Function node with actual API call

2. **Website Posting:**
   - Add HTTP Request node for your CMS API
   - Use WordPress REST API, Contentful, etc.

3. **Social Media Posting:**
   - Use n8n's built-in nodes:
     - Facebook node
     - Instagram node (via Facebook API)
     - Twitter node
     - LinkedIn node
   - Or use HTTP Request with platform APIs

4. **Database Storage:**
   - Add PostgreSQL/MongoDB nodes
   - Store content, status, performance metrics

5. **Error Handling:**
   - Add Error Trigger nodes
   - Add retry logic
   - Add notification nodes (email, Slack)

## Troubleshooting

### Workflows Not Activating

- Check webhook paths match exactly (case-sensitive)
- Ensure workflows are activated (green toggle)
- Check n8n logs for errors

### CORS Issues

- Configure CORS in n8n settings
- Or add CORS headers in Respond to Webhook nodes

### Distribution Not Working

- Verify settings are saved in frontend
- Check distribution object structure matches workflow expectations
- Verify API credentials are correct

### Performance Data Not Showing

- Check performance workflow is activated
- Verify GET request format
- Check browser console for errors

## Next Steps

1. **Connect Real APIs:**
   - OpenAI/Anthropic for content generation
   - Social media APIs for posting
   - CMS APIs for website posting

2. **Add Database:**
   - Store content and status
   - Track performance over time
   - Enable content history

3. **Add Scheduling:**
   - Use n8n Schedule Trigger
   - Queue content for future posting

4. **Add Monitoring:**
   - Set up error notifications
   - Track workflow success rates
   - Monitor API usage
