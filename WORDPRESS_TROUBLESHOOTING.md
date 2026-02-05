# WordPress Posting Troubleshooting

## Quick Debugging Steps

### 1. Check n8n Execution Logs

1. **Go to n8n:** http://localhost:5678
2. **Click "Executions"** in sidebar
3. **Find the approve workflow execution**
4. **Check each node:**
   - **Process Approval** - Should show content object
   - **Post to WordPress** - Check if it executed and what error (if any)

### 2. Check What's Being Sent

**In n8n approve workflow, add a debug node:**

1. **After "Process Approval" node**, add a **"Set" node** or check the output
2. **Look for:**
   - `content.formats.website` - Should exist if website enabled
   - `content.distribution.website.enabled` - Should be `true`
   - `content.distribution.website.apiKey` - Should have WordPress username
   - `content.distribution.website.apiToken` - Should have app password
   - `content.distribution.website.category` - Should have category ID

### 3. Common Issues

#### Issue: "skipWordPress: true" in output
**Cause:** Website not enabled or formats missing
**Fix:** 
- Check Settings in frontend are saved
- Verify `distribution.website.enabled` is `true`
- Check content has `formats.website`

#### Issue: "Unauthorized" error
**Cause:** Wrong WordPress credentials
**Fix:**
- Verify username is correct
- Verify Application Password is correct (with spaces)
- Regenerate Application Password in WordPress

#### Issue: Code node not executing
**Cause:** Code node might not be available or configured wrong
**Fix:**
- Replace Code node with Function node
- Or use HTTP Request node instead

#### Issue: Content missing formats/distribution
**Cause:** Trigger workflow not returning full structure
**Fix:**
- Check trigger workflow returns `formats` and `distribution`
- Verify frontend sends complete content object

## Test the Approve Workflow Manually

### Option 1: Test via n8n UI

1. **Open approve workflow** in n8n
2. **Click "Execute Workflow"** button
3. **In "Process Approval" node**, set test data:
```json
{
  "contentId": "123",
  "content": {
    "id": "123",
    "title": "Test Post",
    "content": "Test content",
    "formats": {
      "website": {
        "title": "Test Post",
        "body": "Test content",
        "metaDescription": "Test",
        "tags": "test",
        "category": "5"
      }
    },
    "distribution": {
      "website": {
        "enabled": true,
        "url": "https://yourwordpresssite.com",
        "endpoint": "/wp-json/wp/v2/posts",
        "apiKey": "your_username",
        "apiToken": "xxxx xxxx xxxx xxxx xxxx xxxx",
        "category": "5"
      }
    }
  }
}
```
4. **Execute** and check if WordPress post is created

### Option 2: Test via Frontend

1. **Open browser console** (F12)
2. **Trigger workflow** from frontend
3. **Approve content**
4. **Check console** for:
   - Request to `/webhook/approve`
   - Response from approve workflow
   - Any errors

## Fix: Replace Code Node with Function Node

If Code node isn't working, replace it with Function node:

1. **Delete** "Post to WordPress" Code node
2. **Add Function node** instead
3. **Use this code:**

```javascript
const content = $input.item.json;

// Check if WordPress posting is enabled
if (!content.formats?.website || !content.distribution?.website?.enabled) {
  return { json: { ...content, websitePost: null, skipWordPress: true } };
}

const website = content.distribution.website;
const format = content.formats.website;

// Parse category ID
let categoryId = parseInt(format.category);
if (isNaN(categoryId)) {
  categoryId = 1;
}

// Prepare tags
const tags = Array.isArray(format.tags) 
  ? format.tags 
  : (typeof format.tags === 'string' ? format.tags.split(',').map(t => t.trim()).filter(t => t) : []);

// WordPress post payload
const wpPost = {
  title: format.title,
  content: format.body,
  status: 'publish',
  categories: [categoryId],
  excerpt: format.metaDescription || format.body.substring(0, 160),
  tags: tags
};

// Create basic auth
const authString = Buffer.from(`${website.apiKey}:${website.apiToken || ''}`).toString('base64');
const baseUrl = website.url.replace(/\/$/, '');
const endpoint = website.endpoint || '/wp-json/wp/v2/posts';

// Use HTTP Request node instead - this Function node should prepare data
// Then add HTTP Request node after this
return {
  json: {
    ...content,
    wordPressRequest: {
      url: `${baseUrl}${endpoint}`,
      method: 'POST',
      headers: {
        'Authorization': `Basic ${authString}`,
        'Content-Type': 'application/json'
      },
      body: wpPost
    }
  }
};
```

4. **Add HTTP Request node** after Function node
5. **Configure HTTP Request:**
   - Method: `={{ $json.wordPressRequest.method }}`
   - URL: `={{ $json.wordPressRequest.url }}`
   - Send Headers: Yes
   - Headers: `={{ $json.wordPressRequest.headers }}`
   - Send Body: Yes
   - Body: `={{ $json.wordPressRequest.body }}`

## Check WordPress Settings

1. **WordPress Admin** → Users → Your Profile
2. **Application Passwords** section
3. **Verify** password was created
4. **Copy** the password (format: `xxxx xxxx xxxx xxxx xxxx xxxx`)
5. **Paste** in frontend Settings

## Verify Category ID

1. **WordPress Admin** → Posts → Categories
2. **Hover** over "News" category
3. **Check URL** for `tag_ID=5` (or whatever your ID is)
4. **Enter** that number in frontend Settings

## Next Steps

1. Check n8n execution logs first
2. Verify content has `formats` and `distribution`
3. Test approve workflow manually with test data
4. Check WordPress credentials
5. Try replacing Code node with Function + HTTP Request
