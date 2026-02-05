# Import n8n Workflows Guide

## Quick Import Method

### Option 1: Import JSON Workflow

1. Open n8n (http://localhost:5678)
2. Click **"Workflows"** in the sidebar
3. Click **"Add Workflow"**
4. Click the **three dots menu** (⋮) → **"Import from File"**
5. Select `n8n-workflow-trigger.json`
6. **Activate** the workflow (toggle switch)

### Option 2: Copy-Paste JSON

1. Open n8n
2. Create new workflow
3. Click **three dots menu** → **"Import from URL or File"**
4. Paste the JSON content from `n8n-workflow-trigger.json`
5. Click **"Import"**
6. **Activate** the workflow

## Manual Setup (Step-by-Step)

If you prefer to build manually, follow these steps:

### Workflow 1: Trigger Endpoint

1. **Create New Workflow** → Name it "Content Workflow - Trigger"

2. **Add Webhook Node:**
   - Drag "Webhook" from node palette
   - Settings:
     - **HTTP Method:** `POST`
     - **Path:** `trigger`
     - **Response Mode:** `Respond to Webhook`
   - Click **"Listen for Test Event"** to get the webhook URL
   - Copy the URL (e.g., `http://localhost:5678/webhook/trigger`)

3. **Add Function Node:**
   - Drag "Function" node after Webhook
   - Paste this code:
   ```javascript
   const input = $input.item.json;
   
   const mockContent = {
     id: Date.now().toString(),
     type: input.data?.contentType || 'article',
     title: `Generated ${input.data?.contentType || 'article'}`,
     content: `Keywords: ${input.data?.keywords?.join(', ') || 'N/A'}\n\nBrief: ${input.data?.brief || 'N/A'}`,
     keywords: input.data?.keywords?.join(', ') || '',
     status: 'pending-review',
     createdAt: new Date().toISOString()
   };
   
   return { json: mockContent };
   ```

4. **Add Respond to Webhook Node:**
   - Drag "Respond to Webhook" after Function
   - Settings:
     - **Respond With:** `JSON`
     - **Response Body:** `={{ $json }}`

5. **Connect Nodes:** Webhook → Function → Respond to Webhook

6. **Save** (Ctrl+S) and **Activate** (toggle switch)

### Workflow 2: Approve Endpoint

1. **Create New Workflow** → Name it "Content Workflow - Approve"

2. **Add Webhook Node:**
   - **HTTP Method:** `POST`
   - **Path:** `approve`

3. **Add Function Node:**
   ```javascript
   return {
     json: {
       contentId: $input.item.json.contentId,
       status: 'approved',
       approvedAt: new Date().toISOString()
     }
   };
   ```

4. **Add Respond to Webhook Node:**
   - **Response Body:** `={{ $json }}`

5. **Save and Activate**

### Workflow 3: Reject Endpoint

Same as Approve, but:
- **Path:** `reject`
- Function returns `status: 'rejected'`

### Workflow 4: Status Endpoint

1. **Create New Workflow** → Name it "Content Workflow - Status"

2. **Add Webhook Node:**
   - **HTTP Method:** `GET`
   - **Path:** `status/:id`

3. **Add Function Node:**
   ```javascript
   return {
     json: {
       workflowId: $input.item.json.params?.id || 'unknown',
       status: 'completed',
       progress: 100
     }
   };
   ```

4. **Add Respond to Webhook Node**

5. **Save and Activate**

### Workflow 5: Performance Endpoint

1. **Create New Workflow** → Name it "Content Workflow - Performance"

2. **Add Webhook Node:**
   - **HTTP Method:** `GET`
   - **Path:** `performance`

3. **Add Function Node:**
   ```javascript
   return {
     json: {
       website: {
         traffic: 12500,
         seoScore: 85
       },
       socialMedia: {
         facebook: { likes: 1250, shares: 320 },
         instagram: { likes: 2100, shares: 450 },
         twitter: { likes: 890, shares: 234 },
         linkedin: { likes: 450, shares: 120 }
       }
     }
   };
   ```

4. **Add Respond to Webhook Node**

5. **Save and Activate**

## Testing After Import

1. **Check Webhook URLs:**
   - In each workflow, click the Webhook node
   - Copy the "Test URL" (should be like `http://localhost:5678/webhook/trigger`)

2. **Update Frontend .env:**
   ```
   VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook
   ```

3. **Test from Frontend:**
   - Start frontend: `npm run dev`
   - Open http://localhost:3000
   - Fill form and click "Trigger Workflow"
   - Check n8n execution logs

## Common Issues

- **"Workflow not found"**: Make sure workflow is **activated** (green toggle)
- **"Webhook path already exists"**: Change the path or deactivate duplicate workflows
- **CORS errors**: Add CORS headers in Respond to Webhook node or configure n8n CORS settings
- **Connection refused**: Verify n8n is running (`n8n start`)

## Next Steps

Once basic workflows work:
1. Add real AI API integration
2. Add database storage
3. Add error handling
4. Add retry logic
5. Expand with full workflow steps from `N8N_WORKFLOW_SETUP.md`
