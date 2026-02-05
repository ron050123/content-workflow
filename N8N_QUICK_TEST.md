# Quick n8n Test Workflow

This is a minimal n8n workflow to quickly test the frontend interface.

## Setup Steps

### 1. Install n8n (if not already installed)

```bash
npm install -g n8n
```

Or use Docker:
```bash
docker run -it --rm --name n8n -p 5678:5678 n8nio/n8n
```

### 2. Start n8n

```bash
n8n start
```

Open http://localhost:5678 in your browser.

### 3. Create Test Workflow

#### Workflow 1: Trigger Endpoint

1. **Add Webhook Node**
   - Click "+" → Search "Webhook"
   - Settings:
     - **HTTP Method:** POST
     - **Path:** `trigger`
     - **Response Mode:** Respond to Webhook
     - **Response Code:** 200

2. **Add Function Node** (for mock content generation)
   - Connect after Webhook
   - Code:
   ```javascript
   const input = $input.item.json;
   
   // Generate mock content
   const mockContent = {
     id: Date.now().toString(),
     type: input.data?.contentType || 'article',
     title: `Generated ${input.data?.contentType || 'article'} - ${new Date().toLocaleDateString()}`,
     content: `Sample content generated based on:\n\nKeywords: ${input.data?.keywords?.join(', ') || 'N/A'}\n\nTrends: ${input.data?.trends?.join(', ') || 'N/A'}\n\nBrief: ${input.data?.brief || 'N/A'}\n\nThis is a mock content that would be replaced with actual AI-generated content in production.`,
     keywords: input.data?.keywords?.join(', ') || '',
     status: 'pending-review',
     createdAt: new Date().toISOString()
   };
   
   return { json: mockContent };
   ```

3. **Add Respond to Webhook Node**
   - Connect after Function
   - Settings:
     - **Response Body:** JSON
     - **Response Data:** `={{ $json }}`

4. **Save and Activate** the workflow

#### Workflow 2: Approve Endpoint

1. **Add Webhook Node**
   - **HTTP Method:** POST
   - **Path:** `approve`
   - **Response Mode:** Respond to Webhook

2. **Add Function Node**
   ```javascript
   const input = $input.item.json;
   
   return {
     json: {
       contentId: input.contentId,
       status: 'approved',
       approvedAt: new Date().toISOString(),
       message: 'Content approved successfully'
     }
   };
   ```

3. **Add Respond to Webhook Node**
   - **Response Data:** `={{ $json }}`

4. **Save and Activate**

#### Workflow 3: Reject Endpoint

1. **Add Webhook Node**
   - **HTTP Method:** POST
   - **Path:** `reject`
   - **Response Mode:** Respond to Webhook

2. **Add Function Node**
   ```javascript
   const input = $input.item.json;
   
   return {
     json: {
       contentId: input.contentId,
       status: 'rejected',
       rejectedAt: new Date().toISOString(),
       message: 'Content rejected, will regenerate'
     }
   };
   ```

3. **Add Respond to Webhook Node**
   - **Response Data:** `={{ $json }}`

4. **Save and Activate**

#### Workflow 4: Status Endpoint

1. **Add Webhook Node**
   - **HTTP Method:** GET
   - **Path:** `status/:id`
   - **Response Mode:** Respond to Webhook

2. **Add Function Node**
   ```javascript
   const workflowId = $input.item.json.params?.id || 'unknown';
   
   return {
     json: {
       workflowId,
       status: 'completed',
       currentStep: 'distribution',
       progress: 100,
       startedAt: new Date().toISOString()
     }
   };
   ```

3. **Add Respond to Webhook Node**
   - **Response Data:** `={{ $json }}`

4. **Save and Activate**

#### Workflow 5: Performance Endpoint

1. **Add Webhook Node**
   - **HTTP Method:** GET
   - **Path:** `performance`
   - **Response Mode:** Respond to Webhook

2. **Add Function Node**
   ```javascript
   return {
     json: {
       website: {
         traffic: 12500,
         trafficChange: 12.5,
         seoScore: 85,
         seoChange: 5
       },
       socialMedia: {
         facebook: {
           likes: 1250,
           shares: 320,
           comments: 89,
           reach: 8500
         },
         instagram: {
           likes: 2100,
           shares: 450,
           comments: 156,
           reach: 12000
         },
         twitter: {
           likes: 890,
           shares: 234,
           comments: 67,
           reach: 5600
         },
         linkedin: {
           likes: 450,
           shares: 120,
           comments: 34,
           reach: 3200
         }
       },
       lastUpdated: new Date().toISOString()
     }
   };
   ```

3. **Add Respond to Webhook Node**
   - **Response Data:** `={{ $json }}`

4. **Save and Activate**

## Test the Integration

1. **Start the frontend:**
   ```bash
   cd C:\Users\anhvu\Desktop\content-workflow
   npm install
   npm run dev
   ```

2. **Make sure .env is configured:**
   ```
   VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook
   ```

3. **Test in browser:**
   - Open http://localhost:3000
   - Go to "Workflow" tab
   - Fill in the form:
     - Keywords: `react, n8n, workflow`
     - Trends: `automation, ai`
     - Brief: `Create a test article`
     - Content Type: `Article`
   - Click "Trigger Workflow"
   - Check n8n execution logs to see the request

4. **Test Content Review:**
   - After triggering, go to "Review" tab
   - You should see the generated content
   - Click "Approve" or "Reject" and check n8n logs

5. **Test Performance Dashboard:**
   - Go to "Performance" tab
   - Should display mock metrics from n8n

## Troubleshooting

- **CORS Issues:** If you get CORS errors, add CORS headers in n8n webhook response or use n8n's CORS settings
- **Webhook Not Found:** Make sure workflows are activated (toggle switch in n8n)
- **Connection Refused:** Verify n8n is running on port 5678
- **Wrong URL:** Check `.env` file has correct `VITE_N8N_WEBHOOK_URL`

## Next Steps

Once basic testing works, expand the workflows with:
- Real AI API integration (OpenAI, Anthropic)
- Database storage for content and metrics
- Actual social media posting integrations
- Error handling and retries
- Workflow state management
