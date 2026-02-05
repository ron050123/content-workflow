# Quick Import Fix

## Problem
The IF node was causing import errors. I've removed it and simplified the workflow.

## Fixed Workflow

The new `workflow-trigger.json` now has:
- ✅ No IF node (removed - was causing errors)
- ✅ Simple linear flow
- ✅ All Function nodes only
- ✅ Clean connections

## Workflow Flow

```
Webhook → Data Collection → AI Generation → Quality Check → 
Standardization → Respond
```

## Try Importing Now

1. **Delete** any failed workflow imports in n8n
2. **Import** `workflow-trigger.json` again
3. **It should work!**

## If Import Still Fails

Create manually in n8n:

1. **Webhook** (POST, path: `trigger`)
2. **Function:** Data Collection
3. **Function:** AI Content Generation  
4. **Function:** Quality Check
5. **Function:** Content Standardization
6. **Respond to Webhook**

Copy the JavaScript code from the JSON file for each Function node.

The simplified workflow should import without errors!
