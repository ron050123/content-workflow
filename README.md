# Content Workflow Manager

A React frontend interface for managing an AI-driven content creation and distribution workflow powered by n8n.

## Features

- **Workflow Visualization**: Visual representation of the entire content workflow
- **Trigger Management**: Manual, scheduled, and event-based workflow triggers
- **Content Review**: Manual and automatic (AI) content quality checks
- **Performance Dashboard**: Track website and social media performance metrics
- **Multi-channel Distribution**: Support for Website (CMS/Blog) and Social Media (Facebook, Instagram, X, LinkedIn)

## Workflow Steps

1. **Trigger** - Schedule / Event / Request
2. **Data Collection** - Keywords, Trends, Brief
3. **AI Content Generation** - Articles / Captions / Hashtags
4. **Quality Check** - Automatic (AI) or Manual review
5. **Content Standardization** - Multi-channel format
6. **Distribution** - Website and Social Media posting
7. **Performance Monitoring** - Traffic, SEO, Engagement metrics
8. **Analysis & Learning** - Feedback loop for continuous improvement

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Configure environment:**
```bash
# Copy example environment file
cp .env.example .env

# Edit .env and add your n8n webhook URL
# VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook
```

3. **Configure WordPress/Social Media (optional):**
   - Go to **Settings** tab in the app
   - Configure WordPress credentials
   - Configure social media platforms
   - Settings are saved in browser LocalStorage

4. **Start development server:**
```bash
npm run dev
```

## ⚠️ Security Warning

**This is a development/demo project. For production use:**
- Add authentication to webhook endpoints
- Store credentials securely (not in LocalStorage)
- Add rate limiting
- Add input validation
- Use environment variables for all secrets

See `SECURITY_ANALYSIS.md` for security considerations.

## n8n Integration

The frontend communicates with n8n through webhook endpoints. Configure your n8n workflow to accept webhooks at:

- `POST /webhook/trigger` - Trigger workflow with data
- `POST /webhook/approve` - Approve content
- `POST /webhook/reject` - Reject content
- `GET /webhook/status/:id` - Get workflow status
- `GET /webhook/performance` - Get performance metrics

## Project Structure

```
src/
  components/
    WorkflowVisualization.jsx  # Visual workflow diagram
    WorkflowControlPanel.jsx   # Trigger and form controls
    ContentReview.jsx          # Content review interface
    PerformanceDashboard.jsx   # Performance metrics
  services/
    n8nService.js              # n8n API integration
  App.jsx                      # Main application
  main.jsx                     # Entry point
```

## Technologies

- React 18
- Vite
- Tailwind CSS
- Axios
- Lucide React (icons)

## License

MIT
