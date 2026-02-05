# WordPress Integration Guide

This guide shows you how to connect your WordPress website to post content to your News page.

## Step 1: Set Up WordPress REST API

### 1.1 Enable WordPress REST API

WordPress REST API is enabled by default in WordPress 4.7+. Verify it's working:
- Visit: `https://yourwebsite.com/wp-json/wp/v2/posts`
- You should see JSON data

### 1.2 Create Application Password (WordPress 5.6+)

1. **Go to WordPress Admin** → **Users** → **Your Profile**
2. Scroll down to **"Application Passwords"** section
3. Enter a name: `n8n Content Workflow`
4. Click **"Add New Application Password"**
5. **Copy the password** (you'll only see it once!)
   - Format: `xxxx xxxx xxxx xxxx xxxx xxxx`

### 1.3 Alternative: Use Plugin for API Authentication

If Application Passwords aren't available, install **"Application Passwords"** plugin or use **"JWT Authentication"** plugin.

## Step 2: Get WordPress Category/Page ID

### For News Category:

1. **Go to WordPress Admin** → **Posts** → **Categories**
2. Find "News" category
3. Hover over it and check the URL: `.../term.php?taxonomy=category&tag_ID=5`
   - The number after `tag_ID=` is your category ID
4. Or use REST API: `https://yourwebsite.com/wp-json/wp/v2/categories?search=news`
   - Look for `"id"` field

### For News Page:

1. **Go to WordPress Admin** → **Pages** → **All Pages**
2. Find "News" page
3. Hover and check URL: `.../post.php?post=123&action=edit`
   - The number after `post=` is your page ID
4. Or use REST API: `https://yourwebsite.com/wp-json/wp/v2/pages?search=news`
   - Look for `"id"` field

## Step 3: Configure in Frontend Settings

1. **Open frontend** → Go to **"Settings"** tab
2. **Enable Website**
3. Fill in:
   - **Type:** `CMS` (WordPress is a CMS)
   - **Website URL:** `https://yourwebsite.com` (no trailing slash)
   - **API Endpoint:** `/wp-json/wp/v2/posts` (for posts) or `/wp-json/wp/v2/pages` (for pages)
   - **API Key:** Your WordPress username
   - **API Token:** The Application Password you created (format: `xxxx xxxx xxxx xxxx xxxx xxxx`)
   - **Default Category:** `News` or category ID (e.g., `5`)

## Step 4: Update n8n Workflow

The workflow needs to be updated to use HTTP Request node for WordPress. See `WORDPRESS_N8N_NODE.md` for the node configuration.

## Step 5: Test the Connection

1. **Trigger a workflow** from frontend
2. **Check n8n execution logs** to see if WordPress post was created
3. **Check WordPress Admin** → **Posts** → **All Posts** to see the new post
4. **Verify** it's in the "News" category

## WordPress REST API Endpoints

### Create Post
```
POST https://yourwebsite.com/wp-json/wp/v2/posts
```

**Headers:**
```
Authorization: Basic base64(username:application_password)
Content-Type: application/json
```

**Body:**
```json
{
  "title": "Post Title",
  "content": "Post content...",
  "status": "publish",
  "categories": [5],
  "tags": ["tag1", "tag2"]
}
```

### Create Page
```
POST https://yourwebsite.com/wp-json/wp/v2/pages
```

**Body:**
```json
{
  "title": "Page Title",
  "content": "Page content...",
  "status": "publish",
  "parent": 123
}
```

## Troubleshooting

### "Unauthorized" Error
- Check username and application password are correct
- Verify Application Password was created correctly
- Try regenerating the application password

### "Forbidden" Error
- Check user has permission to create posts
- Verify user role is Editor or Administrator

### "Category Not Found"
- Verify category ID is correct
- Check category exists in WordPress
- Try using category slug instead of ID

### CORS Issues
- Install "CORS" plugin in WordPress
- Or add CORS headers manually in WordPress

## Security Notes

- **Never commit** WordPress credentials to git
- Use **Application Passwords** instead of main password
- **Revoke** application passwords if compromised
- Consider using **environment variables** in n8n for credentials
