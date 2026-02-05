# n8n Workflow Setup Guide

This guide shows you how to build an n8n workflow to test the Content Workflow Manager frontend interface.

## Overview

The frontend expects these webhook endpoints:
- `POST /webhook/trigger` - Start workflow
- `POST /webhook/approve` - Approve content
- `POST /webhook/reject` - Reject content
- `GET /webhook/status/:id` - Get workflow status
- `GET /webhook/performance` - Get performance metrics

## Workflow Structure

Create a new workflow in n8n with the following structure:

```
1. Webhook (Trigger) → 2. Data Processing → 3. AI Content Generation → 
4. Quality Check → 5. Decision Node → 6. Content Standardization → 
7. Split → 8a. Website Posting | 8b. Social Media Posting → 
9. Performance Tracking → 10. Analysis & Learning
```

## Step-by-Step Setup

### 1. Create Webhook Trigger Node

**Node Type:** Webhook
**Settings:**
- **HTTP Method:** POST
- **Path:** `trigger`
- **Response Mode:** Respond to Webhook
- **Response Code:** 200

**Output:** Receives data from frontend:
```json
{
  "type": "manual",
  "data": {
    "keywords": ["keyword1", "keyword2"],
    "trends": ["trend1"],
    "brief": "Content brief...",
    "contentType": "article",
    "schedule": null
  }
}
```

### 2. Data Collection Node

**Node Type:** Function
**Code:**
```javascript
const keywords = $input.item.json.data.keywords || [];
const trends = $input.item.json.data.trends || [];
const brief = $input.item.json.data.brief || '';
const contentType = $input.item.json.data.contentType || 'article';

// Simulate data collection
const collectedData = {
  keywords: keywords,
  trends: trends,
  brief: brief,
  contentType: contentType,
  timestamp: new Date().toISOString(),
  workflowId: $workflow.id
};

return { json: collectedData };
```

### 3. AI Content Generation Node

**Node Type:** Function (or HTTP Request to AI API)
**Code:**
```javascript
const data = $input.item.json;

// Simulate AI content generation
const generatedContent = {
  id: Date.now().toString(),
  type: data.contentType,
  title: `Generated ${data.contentType} - ${new Date().toLocaleDateString()}`,
  content: `This is a sample ${data.contentType} generated based on:\n\nKeywords: ${data.keywords.join(', ')}\n\nTrends: ${data.trends.join(', ')}\n\nBrief: ${data.brief}\n\n[This would be replaced with actual AI-generated content]`,
  keywords: data.keywords.join(', '),
  status: 'pending-review',
  createdAt: new Date().toISOString(),
  workflowId: data.workflowId
};

return { json: generatedContent };
```

**Alternative:** Use HTTP Request node to call OpenAI, Anthropic, or other AI API:
- **Method:** POST
- **URL:** `https://api.openai.com/v1/chat/completions`
- **Headers:** `Authorization: Bearer YOUR_API_KEY`
- **Body:**
```json
{
  "model": "gpt-4",
  "messages": [
    {
      "role": "system",
      "content": "You are a content creator..."
    },
    {
      "role": "user",
      "content": "Create {{ $json.brief }} with keywords: {{ $json.keywords.join(', ') }}"
    }
  ]
}
```

### 4. Quality Check Node

**Node Type:** Function
**Code:**
```javascript
const content = $input.item.json;

// Simulate quality check (SEO, grammar, plagiarism)
const qualityCheck = {
  ...content,
  qualityCheck: {
    seoScore: Math.floor(Math.random() * 20) + 80, // 80-100
    grammarScore: Math.floor(Math.random() * 10) + 90, // 90-100
    plagiarismScore: Math.floor(Math.random() * 5) + 95, // 95-100
    passed: true,
    checkedAt: new Date().toISOString()
  },
  status: 'quality-checked'
};

return { json: qualityCheck };
```

### 5. Decision Node (Meets Requirements?)

**Node Type:** IF
**Condition:**
- **Value 1:** `{{ $json.qualityCheck.passed }}`
- **Operation:** equals
- **Value 2:** `true`

**True Path:** Continue to standardization
**False Path:** Loop back to AI Generation (or send to manual review)

### 6. Content Standardization Node

**Node Type:** Function
**Code:**
```javascript
const content = $input.item.json;

// Format for multi-channel distribution
const standardized = {
  ...content,
  formats: {
    website: {
      title: content.title,
      body: content.content,
      metaDescription: content.content.substring(0, 160),
      tags: content.keywords,
      category: content.type
    },
    socialMedia: {
      facebook: {
        post: content.content.substring(0, 5000),
        hashtags: content.keywords.map(k => `#${k.replace(/\s+/g, '')}`).join(' ')
      },
      instagram: {
        caption: content.content.substring(0, 2200),
        hashtags: content.keywords.map(k => `#${k.replace(/\s+/g, '')}`).join(' ')
      },
      twitter: {
        tweet: content.content.substring(0, 280),
        hashtags: content.keywords.slice(0, 3).map(k => `#${k.replace(/\s+/g, '')}`).join(' ')
      },
      linkedin: {
        post: content.content.substring(0, 3000),
        hashtags: content.keywords.map(k => `#${k.replace(/\s+/g, '')}`).join(' ')
      }
    }
  },
  status: 'standardized'
};

return { json: standardized };
```

### 7. Split Node (Distribution)

**Node Type:** Split In Batches
**Settings:**
- **Batch Size:** 2
- Creates two parallel paths: Website and Social Media

### 8a. Website Posting Node

**Node Type:** HTTP Request (or CMS-specific node)
**Settings:**
- **Method:** POST
- **URL:** `https://your-cms-api.com/posts`
- **Body:**
```json
{
  "title": "{{ $json.formats.website.title }}",
  "body": "{{ $json.formats.website.body }}",
  "metaDescription": "{{ $json.formats.website.metaDescription }}",
  "tags": "{{ $json.formats.website.tags }}"
}
```

**On Success:** Continue to performance tracking

### 8b. Social Media Posting Node

**Node Type:** Function (or use Facebook/Instagram/Twitter/LinkedIn nodes)
**Code:**
```javascript
const content = $input.item.json;

// Simulate posting to multiple platforms
const posts = {
  facebook: {
    posted: true,
    postId: `fb_${Date.now()}`,
    url: `https://facebook.com/posts/${Date.now()}`
  },
  instagram: {
    posted: true,
    postId: `ig_${Date.now()}`,
    url: `https://instagram.com/p/${Date.now()}`
  },
  twitter: {
    posted: true,
    tweetId: `tw_${Date.now()}`,
    url: `https://twitter.com/status/${Date.now()}`
  },
  linkedin: {
    posted: true,
    postId: `li_${Date.now()}`,
    url: `https://linkedin.com/feed/update/${Date.now()}`
  }
};

return { json: { ...content, socialPosts: posts } };
```

### 9. Performance Tracking Node

**Node Type:** Function
**Code:**
```javascript
const content = $input.item.json;

// Simulate performance metrics
const performance = {
  website: {
    traffic: Math.floor(Math.random() * 5000) + 10000,
    seoScore: Math.floor(Math.random() * 10) + 80,
    pageViews: Math.floor(Math.random() * 2000) + 5000
  },
  socialMedia: {
    facebook: {
      likes: Math.floor(Math.random() * 500) + 1000,
      shares: Math.floor(Math.random() * 200) + 200,
      comments: Math.floor(Math.random() * 100) + 50,
      reach: Math.floor(Math.random() * 3000) + 5000
    },
    instagram: {
      likes: Math.floor(Math.random() * 1000) + 1500,
      shares: Math.floor(Math.random() * 300) + 300,
      comments: Math.floor(Math.random() * 150) + 100,
      reach: Math.floor(Math.random() * 5000) + 8000
    },
    twitter: {
      likes: Math.floor(Math.random() * 500) + 500,
      retweets: Math.floor(Math.random() * 200) + 150,
      replies: Math.floor(Math.random() * 100) + 50,
      reach: Math.floor(Math.random() * 3000) + 4000
    },
    linkedin: {
      likes: Math.floor(Math.random() * 300) + 300,
      shares: Math.floor(Math.random() * 100) + 80,
      comments: Math.floor(Math.random() * 50) + 20,
      reach: Math.floor(Math.random() * 2000) + 2000
    }
  },
  trackedAt: new Date().toISOString()
};

return { json: { ...content, performance } };
```

### 10. Analysis & Learning Node

**Node Type:** Function
**Code:**
```javascript
const data = $input.item.json;

// Store insights for future use
const insights = {
  successfulKeywords: data.keywords,
  performanceScore: data.performance.website.traffic + 
    Object.values(data.performance.socialMedia).reduce((sum, platform) => 
      sum + platform.likes + platform.shares, 0),
  bestPlatform: Object.entries(data.performance.socialMedia)
    .sort((a, b) => (b[1].likes + b[1].shares) - (a[1].likes + a[1].shares))[0][0],
  learnedAt: new Date().toISOString()
};

// In production, save to database or send to learning system
console.log('Insights:', insights);

return { json: { ...data, insights } };
```

## Additional Webhook Endpoints

### Approve Content Webhook

**Node Type:** Webhook
**Settings:**
- **HTTP Method:** POST
- **Path:** `approve`
- **Response Mode:** Respond to Webhook

**Connected Node:** Function
**Code:**
```javascript
const { contentId, status } = $input.item.json;

// Update content status and continue workflow
return {
  json: {
    contentId,
    status: 'approved',
    approvedAt: new Date().toISOString(),
    message: 'Content approved, proceeding to standardization'
  }
};
```

### Reject Content Webhook

**Node Type:** Webhook
**Settings:**
- **HTTP Method:** POST
- **Path:** `reject`
- **Response Mode:** Respond to Webhook

**Connected Node:** Function
**Code:**
```javascript
const { contentId, status } = $input.item.json;

// Reject content and trigger regeneration
return {
  json: {
    contentId,
    status: 'rejected',
    rejectedAt: new Date().toISOString(),
    message: 'Content rejected, regenerating...',
    regenerate: true
  }
};
```

### Get Workflow Status Webhook

**Node Type:** Webhook
**Settings:**
- **HTTP Method:** GET
- **Path:** `status/:id`
- **Response Mode:** Respond to Webhook

**Connected Node:** Function
**Code:**
```javascript
const workflowId = $input.item.json.params.id;

// In production, fetch from database
// For testing, return mock status
return {
  json: {
    workflowId,
    status: 'in-progress',
    currentStep: 'quality-check',
    progress: 60,
    startedAt: new Date().toISOString()
  }
};
```

### Get Performance Metrics Webhook

**Node Type:** Webhook
**Settings:**
- **HTTP Method:** GET
- **Path:** `performance`
- **Response Mode:** Respond to Webhook

**Connected Node:** Function
**Code:**
```javascript
// In production, aggregate from database
// For testing, return mock metrics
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

## Testing the Workflow

1. **Start n8n:**
   ```bash
   npx n8n
   ```

2. **Create the workflow** following the steps above

3. **Activate the workflow** in n8n

4. **Update frontend .env:**
   ```
   VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook
   ```

5. **Test from frontend:**
   - Go to Workflow tab
   - Fill in keywords, trends, and brief
   - Click "Trigger Workflow"
   - Check n8n execution logs

## Production Considerations

- **Store workflow state** in a database (PostgreSQL, MongoDB)
- **Use n8n's built-in nodes** for actual API integrations (OpenAI, Facebook, etc.)
- **Add error handling** with Error Trigger nodes
- **Set up webhook authentication** (API keys, tokens)
- **Use n8n's queue** for handling multiple requests
- **Add retry logic** for failed steps
- **Monitor workflow executions** in n8n's execution history

## Quick Test Workflow (Minimal)

For quick testing, create a simple workflow:

1. **Webhook** (POST `/trigger`) → 
2. **Function** (Generate mock content) → 
3. **Webhook Response** (Return content)

This minimal workflow will allow you to test the frontend immediately while you build out the full workflow.
