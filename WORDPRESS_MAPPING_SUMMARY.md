# WordPress News Page Mapping - Complete Guide

## Quick Summary

To map your WordPress News page in n8n:

1. **Get News Category ID** from WordPress
2. **Configure Settings** in frontend with WordPress credentials
3. **Import WordPress workflow** (`workflow-trigger-wordpress.json`)
4. **Test** by triggering a workflow

## Files Created

### Documentation
- `WORDPRESS_SETUP.md` - Complete WordPress setup guide
- `WORDPRESS_N8N_NODE.md` - Detailed n8n node configuration
- `WORDPRESS_QUICK_START.md` - Step-by-step quick start
- `WORDPRESS_MAPPING_SUMMARY.md` - This file

### Workflow Files
- `n8n-workflows/workflow-trigger-wordpress.json` - WordPress-enabled workflow

### Updated Components
- `src/components/Settings.jsx` - Added WordPress-specific fields:
  - WordPress Username field
  - Application Password field
  - Category ID field with helpful hints

## How It Works

### 1. Frontend Configuration

In **Settings** tab, configure:
```
Website URL: https://yourwebsite.com
API Endpoint: /wp-json/wp/v2/posts
WordPress Username: your_username
Application Password: xxxx xxxx xxxx xxxx xxxx xxxx
Category ID: 5 (News category ID)
```

### 2. n8n Workflow Flow

```
Webhook → Data Collection → AI Generation → Quality Check → 
Decision → Standardization → Prepare WordPress Post → 
Post to WordPress (HTTP Request) → Process Response → 
Performance Tracking → Response
```

### 3. WordPress Post Creation

The workflow:
1. **Prepares WordPress payload:**
   ```json
   {
     "title": "Generated article...",
     "content": "Article content...",
     "status": "publish",
     "categories": [5],
     "tags": ["keyword1", "keyword2"],
     "excerpt": "Meta description..."
   }
   ```

2. **Sends HTTP POST** to: `https://yourwebsite.com/wp-json/wp/v2/posts`

3. **Uses Basic Auth:** `Authorization: Basic base64(username:password)`

4. **Returns WordPress post** with ID and URL

## Finding News Category ID

### Method 1: WordPress Admin
1. Go to **Posts → Categories**
2. Hover over "News"
3. Check URL: `.../term.php?taxonomy=category&tag_ID=5`
4. Category ID is `5`

### Method 2: REST API
Visit: `https://yourwebsite.com/wp-json/wp/v2/categories?search=news`

Response:
```json
[
  {
    "id": 5,
    "name": "News",
    "slug": "news",
    ...
  }
]
```

## Testing Checklist

- [ ] WordPress Application Password created
- [ ] News Category ID found
- [ ] Settings configured in frontend
- [ ] WordPress workflow imported in n8n
- [ ] Workflow activated
- [ ] Test workflow triggered
- [ ] Post appears in WordPress
- [ ] Post is in News category

## Common Issues & Solutions

### Issue: "Unauthorized" Error
**Solution:** 
- Verify username and Application Password
- Check Application Password has spaces: `xxxx xxxx xxxx`
- Regenerate Application Password if needed

### Issue: Post Not in News Category
**Solution:**
- Verify Category ID is correct (number, not name)
- Check n8n execution logs show correct category ID
- Verify category exists in WordPress

### Issue: Post Created as Draft
**Solution:**
- Check workflow sets `status: "publish"`
- Verify user has permission to publish

### Issue: CORS Error
**Solution:**
- Install WordPress CORS plugin
- Or configure CORS headers in WordPress

## Next Steps

1. **Replace Mock AI** with real OpenAI/Anthropic API
2. **Add Featured Image** support
3. **Add Custom Fields** for WordPress
4. **Add Post Scheduling** via WordPress API
5. **Add Multiple Categories** support
6. **Add Error Handling** and retry logic

## Example n8n Node Configuration

### HTTP Request Node (Post to WordPress)

**Method:** POST
**URL:** `={{ $json.wordPressPost.url }}`
**Headers:**
- `Authorization`: `={{ $json.wordPressPost.headers.Authorization }}`
- `Content-Type`: `application/json`
**Body (JSON):**
```json
={{ $json.wordPressPost.body }}
```

This will create a post in WordPress with the News category!
