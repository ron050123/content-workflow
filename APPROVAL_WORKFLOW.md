# Approval Workflow Guide

## How the Approval Flow Works

The workflow has been restructured so that **content is only posted after approval**.

### Workflow Steps

1. **Trigger Workflow** (`/webhook/trigger`)
   - Data Collection
   - AI Content Generation
   - Quality Check
   - Content Standardization
   - **STOPS HERE** - Returns content with status `pending-review`
   - Content appears in frontend "Review" tab

2. **Approve Content** (`/webhook/approve`)
   - Receives full content object
   - Posts to WordPress (if enabled)
   - Posts to Social Media (if enabled)
   - Tracks performance
   - Returns posting results

3. **Reject Content** (`/webhook/reject`)
   - Marks content as rejected
   - Can trigger regeneration (optional)

## Updated Workflow Structure

### Trigger Workflow (`workflow-trigger.json`)

**Flow:**
```
Webhook → Data Collection → AI Generation → Quality Check → 
Decision → Standardization → Respond (with pending-review status)
```

**Returns:**
```json
{
  "id": "1234567890",
  "type": "article",
  "title": "Generated article...",
  "content": "Article content...",
  "status": "pending-review",
  "formats": {
    "website": { ... },
    "socialMedia": { ... }
  },
  "distribution": {
    "website": { ... },
    "socialMedia": { ... }
  }
}
```

### Approve Workflow (`workflow-approve.json`)

**Flow:**
```
Webhook → Process Approval → Post to WordPress → 
Post to Social Media → Performance Tracking → Respond
```

**Receives:**
```json
{
  "contentId": "1234567890",
  "content": {
    "id": "1234567890",
    "formats": { ... },
    "distribution": { ... },
    ...
  },
  "status": "approved"
}
```

**Posts to WordPress** using the `formats.website` and `distribution.website` data.

## Frontend Integration

### ContentReview Component

When user clicks "Approve":
1. Calls `approveContent(content)` with **full content object**
2. Frontend sends entire content object to n8n approve webhook
3. n8n approve workflow posts to WordPress
4. Frontend shows success message with WordPress URL

### WorkflowControlPanel

When workflow is triggered:
1. Generates content with full structure
2. Includes `formats` and `distribution` in content object
3. Content appears in Review tab with all necessary data

## Testing the Approval Flow

1. **Trigger Workflow:**
   - Fill form in frontend
   - Click "Trigger Workflow"
   - Content appears in "Review" tab

2. **Approve Content:**
   - Go to "Review" tab
   - Click "Approve" on content
   - Check n8n execution logs for approve workflow
   - Verify WordPress post was created
   - Check WordPress admin → Posts

3. **Reject Content:**
   - Click "Reject" on content
   - Content is removed from review queue
   - Can trigger regeneration (if implemented)

## Important Notes

- **Content must include `formats` and `distribution`** for approve workflow to post
- **Approve workflow expects full content object**, not just contentId
- **WordPress posting only happens after approval**
- **Social media posting only happens after approval**

## Troubleshooting

### Content Not Posting After Approval

- **Check:** Content object includes `formats.website` and `distribution.website`
- **Verify:** WordPress settings are configured in frontend
- **Check:** n8n approve workflow execution logs
- **Verify:** WordPress credentials are correct

### "Cannot read properties of undefined" Error

- **Cause:** Content object missing `formats` or `distribution`
- **Fix:** Ensure trigger workflow returns full content structure
- **Check:** Frontend sends complete content object to approve webhook

### Content Not Appearing in Review

- **Check:** Trigger workflow returns content with `status: 'pending-review'`
- **Verify:** Frontend receives and stores content correctly
- **Check:** Content object structure matches expected format
