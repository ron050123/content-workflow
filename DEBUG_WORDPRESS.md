# Debug WordPress Posting Issue

## Step-by-Step Debugging

### 1. Check n8n Execution Logs

1. **Go to n8n:** http://localhost:5678
2. **Click "Executions"** in sidebar
3. **Find the approve workflow execution** (should be recent)
4. **Click on it** to see details
5. **Check each node:**

#### Process Approval Node
- **Should show:** Content object with `formats` and `distribution`
- **Look for:** `formats.website` exists
- **Look for:** `distribution.website.enabled` is `true`

#### Prepare WordPress Request Node
- **Check output:**
  - `skipWordPress: true` = WordPress not enabled or formats missing
  - `wordPressRequest` object = Ready to post
- **Look for:** `wordPressRequest.url` has correct WordPress URL
- **Look for:** `wordPressRequest.headers.Authorization` exists

#### Post to WordPress Node
- **Check status:**
  - ✅ **201 Created** = Success! Post was created
  - ❌ **401 Unauthorized** = Wrong credentials
  - ❌ **403 Forbidden** = User doesn't have permission
  - ❌ **404 Not Found** = Wrong URL or endpoint
  - ❌ **Other error** = Check error message

#### Process WordPress Response Node
- **Check output:**
  - `websitePost.posted: true` = Success
  - `websitePost.error` = Error occurred

### 2. Check Frontend Settings

1. **Open frontend:** http://localhost:3000
2. **Go to Settings tab**
3. **Verify:**
   - ✅ Website is **enabled** (toggle ON)
   - ✅ Website URL is correct (no trailing slash)
   - ✅ API Endpoint is `/wp-json/wp/v2/posts`
   - ✅ WordPress Username is correct
   - ✅ Application Password is correct (with spaces)
   - ✅ Category ID is a number (e.g., `5`)

4. **Click "Save Settings"** again to ensure it's saved

### 3. Check Content Object Structure

When you approve content, check browser console (F12):

1. **Go to Review tab**
2. **Open browser console** (F12)
3. **Click "Approve"** on content
4. **Look for:**
   - Request to `/webhook/approve`
   - Request payload should have `content` object
   - `content.formats.website` should exist
   - `content.distribution.website` should exist

### 4. Test WordPress Connection Manually

Test if WordPress API works:

```bash
# Replace with your actual credentials
curl -X POST https://yourwordpresssite.com/wp-json/wp/v2/posts \
  -H "Authorization: Basic base64(username:password)" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Post",
    "content": "Test content",
    "status": "publish",
    "categories": [5]
  }'
```

If this works, WordPress API is fine. If not, check WordPress credentials.

### 5. Common Issues & Fixes

#### Issue: "skipWordPress: true" in n8n logs
**Cause:** Website not enabled or formats missing
**Fix:**
1. Check Settings in frontend
2. Verify `distribution.website.enabled` is `true`
3. Check content has `formats.website` structure
4. Re-save settings and trigger workflow again

#### Issue: "401 Unauthorized"
**Cause:** Wrong WordPress credentials
**Fix:**
1. Regenerate Application Password in WordPress
2. Copy password exactly (with spaces)
3. Update Settings in frontend
4. Save and try again

#### Issue: "403 Forbidden"
**Cause:** User doesn't have permission
**Fix:**
1. Check WordPress user role (needs Editor or Administrator)
2. Verify user can create posts manually
3. Try with different WordPress user

#### Issue: "404 Not Found"
**Cause:** Wrong URL or endpoint
**Fix:**
1. Verify Website URL is correct
2. Check API Endpoint is `/wp-json/wp/v2/posts`
3. Test WordPress REST API: `https://yoursite.com/wp-json/wp/v2/posts`

#### Issue: Code node not working
**Fixed:** I've replaced Code node with Function + HTTP Request nodes
**Action:** Re-import `workflow-approve.json`

## Updated Approve Workflow

I've updated `workflow-approve.json` to:
- ✅ Use Function node instead of Code node (more compatible)
- ✅ Use HTTP Request node for WordPress posting
- ✅ Added debug logging
- ✅ Better error handling

## Next Steps

1. **Re-import** `workflow-approve.json` (updated version)
2. **Check n8n execution logs** when you approve
3. **Verify** each node executes correctly
4. **Check** WordPress admin for the post

The updated workflow should work better!
