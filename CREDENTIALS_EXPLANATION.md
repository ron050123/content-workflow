# WordPress Credentials Explanation

## Yes, the Mapping is Correct! ✅

### Frontend Settings:
- **WordPress Username** → Stored as `apiKey` → Used as Basic Auth username
- **Application Password** → Stored as `apiToken` → Used as Basic Auth password

### How It Works:

1. **You enter in Settings:**
   - Username: `admin`
   - Application Password: `oDafEcE0IOw&&W)L5j$bOw(I`

2. **Stored as:**
   ```json
   {
     "website": {
       "apiKey": "admin",
       "apiToken": "oDafEcE0IOw&&W)L5j$bOw(I"
     }
   }
   ```

3. **n8n workflow creates Basic Auth:**
   ```javascript
   const authString = Buffer.from(`${apiKey}:${apiToken}`).toString('base64');
   // Results in: "Basic YWRtaW46b0RhZkVjRTBJTyYmJ1cpTzUkjJGJPdyhJ"
   ```

4. **WordPress receives:**
   ```
   Authorization: Basic YWRtaW46b0RhZkVjRTBJTyYmJ1cpTzUkjJGJPdyhJ
   ```

5. **WordPress decodes and authenticates:**
   - Username: `admin`
   - Password: `oDafEcE0IOw&&W)L5j$bOw(I`

## Important Notes

### Category ID Issue

I noticed your category is set to `"News"` (a string). WordPress REST API needs a **number** (category ID).

**Fix:**
1. **Find News category ID:**
   - WordPress Admin → Posts → Categories
   - Hover over "News" → Check URL for `tag_ID=5` (or whatever number)
   - Or visit: `https://onfa.us/wp-json/wp/v2/categories?search=News`
   - Look for the `"id"` field

2. **Update Settings:**
   - Change Category ID from `News` to the number (e.g., `5`)

### Application Password Format

Your Application Password: `oDafEcE0IOw&&W)L5j$bOw(I`

**Important:** 
- ✅ This looks correct (no spaces, which is fine)
- ✅ Application Passwords can have special characters
- ✅ Make sure you copied it completely (it might be cut off)

### Testing Credentials

Test if credentials work:

```bash
curl -X GET https://onfa.us/wp-json/wp/v2/posts \
  -u "admin:oDafEcE0IOw&&W)L5j$bOw(I"
```

If this returns posts, credentials are correct!

## Summary

✅ **Mapping is correct:**
- `apiKey` = WordPress username
- `apiToken` = Application Password

⚠️ **Fix needed:**
- Change Category from `"News"` to category ID number (e.g., `5`)

The workflow will use these correctly for WordPress authentication!
