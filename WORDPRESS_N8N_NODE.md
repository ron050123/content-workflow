# WordPress n8n Node Configuration

This shows how to replace the mock "Website Posting" node with an actual WordPress HTTP Request node.

## Option 1: Using HTTP Request Node (Recommended)

### Replace the "Website Posting" Function Node

1. **Delete** the current "Website Posting" Function node
2. **Add HTTP Request Node** after "Content Standardization"

### HTTP Request Node Configuration

**Node Name:** `WordPress Post`

**Settings:**

- **Method:** `POST`
- **URL:** `={{ $json.distribution.website.url }}/wp-json/wp/v2/posts`
- **Authentication:** `Generic Credential Type`
- **Send Headers:** `Yes`
- **Header Parameters:**
  - **Name:** `Authorization`
  - **Value:** `Basic {{ btoa($json.distribution.website.apiKey + ':' + $json.distribution.website.apiToken) }}`
  - **Name:** `Content-Type`
  - **Value:** `application/json`

**Send Body:** `Yes`
**Body Content Type:** `JSON`

**JSON Body:**
```json
{
  "title": "={{ $json.formats.website.title }}",
  "content": "={{ $json.formats.website.body }}",
  "status": "publish",
  "categories": [{{ $json.formats.website.category }}],
  "excerpt": "={{ $json.formats.website.metaDescription }}",
  "tags": {{ JSON.stringify($json.formats.website.tags) }}
}
```

### Better: Use Function Node to Build Request

**Node Name:** `Prepare WordPress Request`

**Code:**
```javascript
const content = $input.item.json;

if (!content.formats.website || !content.distribution?.website?.enabled) {
  return { json: { ...content, websitePost: null, skipWordPress: true } };
}

const website = content.distribution.website;
const format = content.formats.website;

// Parse category - could be ID or name
let categoryId = format.category;
if (isNaN(categoryId)) {
  // If it's a name, you'd need to look it up first
  // For now, assume it's an ID
  categoryId = parseInt(format.category) || 1;
}

// Build WordPress post data
const wpPost = {
  title: format.title,
  content: format.body,
  status: 'publish',
  categories: [categoryId],
  excerpt: format.metaDescription,
  tags: Array.isArray(format.tags) ? format.tags : format.tags.split(',').map(t => t.trim())
};

// Create basic auth header
const credentials = Buffer.from(`${website.apiKey}:${website.apiToken}`).toString('base64');

return {
  json: {
    ...content,
    wordPressRequest: {
      url: `${website.url}/wp-json/wp/v2/posts`,
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json'
      },
      body: wpPost
    }
  }
};
```

**Then add HTTP Request Node:**

- **Method:** `={{ $json.wordPressRequest.method }}`
- **URL:** `={{ $json.wordPressRequest.url }}`
- **Send Headers:** `Yes`
- **Headers:** `={{ $json.wordPressRequest.headers }}`
- **Send Body:** `Yes`
- **Body:** `={{ $json.wordPressRequest.body }}`

## Option 2: Using n8n WordPress Node (If Available)

If you have a WordPress-specific n8n node installed:

1. **Add WordPress Node**
2. **Configure:**
   - **Operation:** `Create Post`
   - **Title:** `={{ $json.formats.website.title }}`
   - **Content:** `={{ $json.formats.website.body }}`
   - **Status:** `publish`
   - **Categories:** `={{ $json.formats.website.category }}`
   - **Tags:** `={{ $json.formats.website.tags }}`

## Complete Updated Workflow Node

Here's the complete Function node code that handles WordPress posting:

```javascript
const content = $input.item.json;

// Skip if website not enabled
if (!content.formats.website || !content.distribution?.website?.enabled) {
  return { json: { ...content, websitePost: null } };
}

const website = content.distribution.website;
const format = content.formats.website;

// Parse category ID (handle both ID and name)
let categoryId = format.category;
if (isNaN(parseInt(categoryId))) {
  // If category is a name, default to 1 or look it up
  // For production, add category lookup logic here
  categoryId = 1;
} else {
  categoryId = parseInt(categoryId);
}

// Prepare tags array
const tags = Array.isArray(format.tags) 
  ? format.tags 
  : format.tags.split(',').map(t => t.trim()).filter(t => t);

// Build WordPress post payload
const wpPostData = {
  title: format.title,
  content: format.body,
  status: 'publish',
  categories: [categoryId],
  excerpt: format.metaDescription || format.body.substring(0, 160),
  tags: tags
};

// Create basic auth credentials
const authString = Buffer.from(`${website.apiKey}:${website.apiToken}`).toString('base64');

// Return data for HTTP Request node
return {
  json: {
    ...content,
    wordPressPost: {
      url: `${website.url.replace(/\/$/, '')}/wp-json/wp/v2/posts`,
      method: 'POST',
      headers: {
        'Authorization': `Basic ${authString}`,
        'Content-Type': 'application/json'
      },
      body: wpPostData
    }
  }
};
```

## Testing the Node

1. **Run workflow** with website enabled
2. **Check execution logs** in n8n
3. **Verify** HTTP Request node shows:
   - Status: 201 Created (success)
   - Response contains WordPress post ID
4. **Check WordPress** → Posts → All Posts
5. **Verify** post is in News category

## Error Handling

Add an **Error Trigger** node after HTTP Request:

**On Error:**
```javascript
const error = $input.item.json.error;

return {
  json: {
    error: true,
    message: error.message || 'Failed to post to WordPress',
    details: error,
    content: $input.item.json.content
  }
};
```

Then add notification (email, Slack, etc.) or retry logic.
