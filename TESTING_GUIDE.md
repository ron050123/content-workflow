# Complete Testing Guide

## Workflows to Import

Import these **4 workflows** in n8n:

1. ✅ **workflow-trigger.json** - Main workflow (generates content, waits for approval)
2. ✅ **workflow-approve.json** - Posts to WordPress after approval
3. ✅ **workflow-reject.json** - Handles rejection
4. ✅ **workflow-performance.json** - Returns performance metrics (optional)

## Step-by-Step Testing

### 1. Import Workflows in n8n

1. **Open n8n:** http://localhost:5678
2. **For each workflow file:**
   - Click **"Workflows"** → **"Add Workflow"**
   - Click **three dots (⋮)** → **"Import from File"**
   - Select the JSON file
   - Click **"Import"**
   - **Activate** the workflow (toggle switch ON)

### 2. Configure Frontend Settings

1. **Start frontend:**
   ```bash
   npm install
   npm run dev
   ```

2. **Open:** http://localhost:3000

3. **Go to Settings tab:**
   - **Enable Website**
   - **Website URL:** `https://yourwordpresssite.com`
   - **API Endpoint:** `/wp-json/wp/v2/posts`
   - **WordPress Username:** Your WordPress username
   - **Application Password:** Your WordPress app password
   - **Category ID:** Your News category ID (e.g., `5`)
   - **Click "Save Settings"**

### 3. Test Workflow Trigger

1. **Go to "Workflow" tab**
2. **Fill in the form:**
   - Keywords: `test, workflow, automation`
   - Trends: `ai, content`
   - Brief: `Create a test article about workflow automation`
   - Content Type: `Article`
3. **Click "Trigger Workflow"**
4. **Check:**
   - Status updates in workflow visualization
   - Content appears in "Review" tab

### 4. Test Content Review

1. **Go to "Review" tab**
2. **You should see:**
   - Content card with title, keywords, and content
   - "Approve" and "Reject" buttons
3. **Click "Approve"**
4. **Check:**
   - Success message appears
   - Content card turns green with "Approved" badge
   - WordPress link appears (if posting succeeded)
   - Check WordPress admin → Posts → All Posts
   - New post should be in News category

### 5. Test Rejection

1. **Trigger another workflow** (or use existing content)
2. **Go to Review tab**
3. **Click "Reject"**
4. **Check:**
   - Content card turns red with "Rejected" badge
   - Content stays visible (not removed)

### 6. Test Performance Dashboard

1. **Go to "Performance" tab**
2. **Click "Refresh"**
3. **Check:**
   - Website metrics display
   - Social media metrics display

## Expected Workflow Flow

### Trigger Workflow (`/webhook/trigger`)
```
1. Webhook receives request
2. Data Collection
3. AI Content Generation
4. Quality Check
5. Decision (Meets Requirements?)
6. Content Standardization
7. Returns content with status: 'pending-review'
```

### Approve Workflow (`/webhook/approve`)
```
1. Webhook receives approval
2. Process Approval
3. Post to WordPress (if enabled)
4. Post to Social Media (if enabled)
5. Performance Tracking
6. Returns posting results
```

## Troubleshooting

### Content Not Appearing in Review
- **Check:** n8n trigger workflow executed successfully
- **Check:** Browser console for errors
- **Check:** Content has `status: 'pending-review'`

### WordPress Post Not Created
- **Check:** Settings are saved correctly
- **Check:** WordPress credentials are correct
- **Check:** Category ID is correct
- **Check:** n8n approve workflow execution logs
- **Check:** WordPress user has permission to create posts

### Import Errors
- **Try:** Manual node creation (see below)
- **Check:** n8n version compatibility
- **Try:** Creating workflow from scratch

## Manual Workflow Creation (If Import Fails)

### Trigger Workflow

1. **Create Webhook node:**
   - Method: POST
   - Path: `trigger`
   - Response Mode: Respond to Webhook

2. **Add Function nodes** (copy code from JSON):
   - Data Collection
   - AI Content Generation
   - Quality Check
   - Content Standardization

3. **Add IF node:**
   - Condition: `{{ $json.qualityCheck.passed }}` equals `true`

4. **Add Respond to Webhook node**

5. **Connect:** Webhook → Data Collection → AI Generation → Quality Check → IF → Standardization → Respond

### Approve Workflow

1. **Create Webhook node:**
   - Method: POST
   - Path: `approve`

2. **Add Code node** (for WordPress posting):
   - Copy code from workflow-approve.json

3. **Add Function nodes:**
   - Post to Social Media
   - Performance Tracking

4. **Add Respond to Webhook node**

5. **Connect:** Webhook → Code (WordPress) → Social Media → Performance → Respond

## Quick Test Checklist

- [ ] All 4 workflows imported and activated
- [ ] Frontend running on http://localhost:3000
- [ ] Settings configured (WordPress credentials)
- [ ] Trigger workflow works (content appears in Review)
- [ ] Approve workflow works (WordPress post created)
- [ ] Reject workflow works (content marked rejected)
- [ ] Performance dashboard shows metrics
- [ ] Approved/rejected content stays visible with status badges

## Success Indicators

✅ **Trigger Success:**
- Content appears in Review tab
- Status shows "pending-review"

✅ **Approve Success:**
- Content card turns green
- "Approved" badge appears
- WordPress link appears
- Post exists in WordPress

✅ **Reject Success:**
- Content card turns red
- "Rejected" badge appears
- Content stays in list

You're all set! The workflow is ready to test.
