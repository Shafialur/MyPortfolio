# Email Contact Form Setup Guide

This guide will help you set up automatic email delivery for your contact form.

## Quick Setup (5 minutes)

### Step 1: Sign Up for EmailJS
1. Go to [https://www.emailjs.com](https://www.emailjs.com)
2. Sign up for a free account (100 emails/month free)
3. Verify your email

### Step 2: Add Gmail Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Select **Gmail**
4. Click **Connect Account** and authorize with your Gmail
5. Copy your **Service ID** (you'll need this)

### Step 3: Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template:

```
Subject: New Contact Form Message from {{from_name}}

From: {{from_name}} <{{from_email}}>

Message:
{{message}}

---
Reply to: {{reply_to}}
```

4. Set **To Email** to: `shafialur313@gmail.com`
5. Click **Save**
6. Copy your **Template ID** (you'll need this)

### Step 4: Get Public Key
1. Go to **Account** → **General**
2. Scroll to **API Keys**
3. Copy your **Public Key**

### Step 5: Update Your Code
Open `src/App.tsx` and find these lines (around line 85-87):

```typescript
const SERVICE_ID = 'YOUR_SERVICE_ID' // Replace with your EmailJS Service ID
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID' // Replace with your EmailJS Template ID
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY' // Replace with your EmailJS Public Key
```

Replace the placeholder values with your actual values:

```typescript
const SERVICE_ID = 'service_abc123' // Your Service ID from Step 2
const TEMPLATE_ID = 'template_xyz789' // Your Template ID from Step 3
const PUBLIC_KEY = 'your-public-key-here' // Your Public Key from Step 4
```

### Step 6: Test It!
1. Run your portfolio: `npm run dev`
2. Navigate to the Contact section
3. Fill out and submit the form
4. Check your email inbox (shafialur313@gmail.com)

## How It Works

- **With EmailJS configured**: Messages are sent directly to your email automatically
- **Without EmailJS configured**: The mailto fallback opens the user's email client

## Troubleshooting

**Emails not sending?**
- Double-check your Service ID, Template ID, and Public Key
- Make sure you've authorized Gmail in EmailJS
- Check the browser console for errors (F12 → Console)

**Need more emails?**
- Free plan: 100 emails/month
- Paid plans start at $15/month for 1,000 emails
- More info: https://www.emailjs.com/pricing

## Security Note

Never commit your actual keys to version control. If you push this to GitHub, consider using environment variables instead of hardcoding the values.
