# WordPress Quick Start Guide

## Step-by-Step: Connect WordPress News Page

### 1. Get WordPress Credentials

1. **Login to WordPress Admin**
2. **Go to:** Users → Your Profile
3. **Scroll to:** "Application Passwords" section
4. **Enter name:** `n8n Content Workflow`
5. **Click:** "Add New Application Password"
6. **Copy the password** (format: `xxxx xxxx xxxx xxxx xxxx xxxx`)

### 2. Find News Category ID

**Option A: Via WordPress Admin**
1. Go to **Posts → Categories**
2. Hover over "News" category
3. Check URL: `.../term.php?taxonomy=category&tag_ID=5`
4. The number after `tag_ID=` is your category ID (e.g., `5`)

**Option B: Via REST API**
1. Visit: `https://yourwebsite.com/wp-json/wp/v2/categories?search=news`
2. Find the category object
3. Note the `"id"` field (e.g., `5`)

### 3. Configure Frontend Settings

1. **Open frontend** → Go to **"Settings"** tab
2. **Enable Website** (toggle switch)
3. Fill in:
   - **Type:** `CMS` (WordPress is a CMS)
   - **Website URL:** `https://yourwebsite.com` (no trailing slash)
   - **API Endpoint:** `/wp-json/wp/v2/posts`
   - **WordPress Username:** Your WordPress username
   - **Application Password:** The password you copied (with spaces: `xxxx xxxx xxxx...`)
   - **Category ID or Name:** `5` (or whatever your News category ID is)
4. **Click "Save Settings"**

### 4. Import WordPress Workflow

1. **Open n8n** → http://localhost:5678
2. **Import:** `n8n-workflows/workflow-trigger-wordpress.json`
3. **Activate** the workflow (toggle switch)

### 5. Test Posting to News Page

1. **Go to frontend** → **"Workflow"** tab
2. **Fill form:**
   - Keywords: `news, test, wordpress`
   - Trends: `automation`
   - Brief: `Test post for News page`
   - Content Type: `Article`
3. **Click "Trigger Workflow"**
4. **Check n8n execution:**
   - Should show "Post to WordPress" node executed
   - Status should be 201 Created
   - Response should contain post ID
5. **Check WordPress:**
   - Go to **Posts → All Posts**
   - Find your new post
   - Verify it's in **"News"** category

## Troubleshooting

### Error: "Unauthorized" (401)
- **Check:** Username and Application Password are correct
- **Verify:** Application Password was created correctly
- **Try:** Regenerate Application Password

### Error: "Forbidden" (403)
- **Check:** User has Editor or Administrator role
- **Verify:** User can create posts manually

### Error: "Category Not Found"
- **Check:** Category ID is correct
- **Verify:** Category exists in WordPress
- **Try:** Use category name instead of ID (requires lookup)

### Post Created But Wrong Category
- **Check:** Category ID in settings matches WordPress
- **Verify:** Category ID is a number, not a name
- **Check:** n8n execution logs show correct category ID

### Post Not Appearing
- **Check:** Post status is "publish" (not "draft")
- **Verify:** WordPress post was actually created (check n8n response)
- **Check:** WordPress admin → Posts → All Posts (including drafts)

## Example Settings

```
Website URL: https://mywebsite.com
API Endpoint: /wp-json/wp/v2/posts
WordPress Username: admin
Application Password: xxxx xxxx xxxx xxxx xxxx xxxx
Category ID: 5
```

## What Happens When You Trigger

1. **Content is generated** (mock or real AI)
2. **Content is standardized** for WordPress format
3. **WordPress post is created** via REST API:
   - Title: Generated title
   - Content: Generated content
   - Category: News (ID: 5)
   - Status: Published
   - Tags: From keywords
4. **Response includes** WordPress post ID and URL
5. **Performance tracking** records the post

## Next Steps

- Replace mock AI generation with real AI API
- Add featured image support
- Add custom fields support
- Add post scheduling
- Add multiple category support
