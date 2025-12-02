# AWS SES Setup Instructions

## Prerequisites

- AWS Account with Amplify CLI configured
- Access to AWS SES (Simple Email Service)

## Step 1: Verify Email Addresses in SES

Before you can send emails, you need to verify email addresses in AWS SES.

### Option A: Using AWS Console

1. Go to [AWS SES Console](https://console.aws.amazon.com/ses/)
2. Click "Verified identities" in the left sidebar
3. Click "Create identity"
4. Select "Email address"
5. Enter: `partner@elamglobal.com`
6. Click "Create identity"
7. Check the email inbox for verification link
8. Also verify: `noreply@elamglobal.com` (for "From" address)

### Option B: Using AWS CLI

```bash
# Verify partner@elamglobal.com
aws ses verify-email-identity --email-address partner@elamglobal.com

# Verify noreply@elamglobal.com
aws ses verify-email-identity --email-address noreply@elamglobal.com
```

## Step 2: Move Out of SES Sandbox (Production)

By default, SES is in "sandbox mode" which has limitations:

- Can only send to verified email addresses
- Limited sending quota

To move to production:

1. Go to [SES Console](https://console.aws.amazon.com/ses/)
2. Click "Account dashboard" in the left sidebar
3. Click "Request production access"
4. Fill out the form explaining your use case
5. Wait for AWS approval (usually 24 hours)

## Step 3: Deploy Lambda Function

```bash
# Initialize Amplify (if not already done)
amplify init

# Add the function
amplify add function
# Choose: contactFormHandler
# Choose: NodeJS
# Choose: Lambda function (serverless function)

# Push to AWS
amplify push
```

## Step 4: Create API Gateway Endpoint

```bash
# Add API
amplify add api
# Choose: REST
# Provide friendly name: contactAPI
# Provide path: /contact
# Choose: Create a new Lambda function (contactFormHandler)
# Restrict API access: No
# Add another path: No

# Push changes
amplify push
```

## Step 5: Configure Environment Variables

The Lambda function uses these environment variables:

- `AWS_REGION`: Set automatically by Amplify
- `SES_FROM_EMAIL`: Optional, defaults to <noreply@elamglobal.com>

To set custom variables:

```bash
amplify update function
# Select: contactFormHandler
# Select: Environment variables configuration
# Add: SES_FROM_EMAIL = noreply@elamglobal.com
```

## Step 6: Update Environment Variable

After deployment, Amplify will provide an API endpoint URL like:

```
https://abc123.execute-api.us-east-1.amazonaws.com/prod/contact
```

**IMPORTANT: Update your `.env.local` file:**

1. Open `.env.local` in your project root
2. Replace the placeholder URL with your actual API Gateway endpoint:

```env
# Contact Form API Endpoint
# Replace with your actual API Gateway URL from Amplify
VITE_CONTACT_API_URL=https://YOUR-ACTUAL-API-ID.execute-api.YOUR-REGION.amazonaws.com/prod/contact
```

**Example:**

```env
VITE_CONTACT_API_URL=https://abc123xyz.execute-api.us-east-1.amazonaws.com/prod/contact
```

3. Save the file
4. Restart your dev server if running locally: `npm run dev`

**For Production Deployment:**

- Set this as an environment variable in your Amplify Console:
  - Go to: Amplify Console → App Settings → Environment variables
  - Add: `VITE_CONTACT_API_URL` = your API Gateway URL
  - This ensures the production build uses the correct endpoint

## Step 7: Testing

### Test with curl

```bash
curl -X POST https://your-api-url/contact \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Test",
    "lastName": "User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "jobTitle": "Developer",
    "company": "Test Co",
    "country": "US",
    "message": "This is a test"
  }'
```

### Expected Response

```json
{
  "message": "Email sent successfully",
  "messageId": "..."
}
```

## Troubleshooting

### Error: "Email address is not verified"

- Make sure both `partner@elamglobal.com` and `noreply@elamglobal.com` are verified in SES
- Check the email verification links

### Error: "MessageRejected: Email address is not verified"

- You're still in SES Sandbox mode
- Either request production access OR only send to verified emails for testing

### CORS Errors

- The Lambda function includes CORS headers
- Make sure API Gateway CORS is also enabled

### No email received

- Check AWS CloudWatch Logs for the Lambda function
- Verify SES sending limits haven't been reached
- Check spam folder

## Cost Estimate

AWS SES Pricing (as of 2024):

- First 62,000 emails/month: FREE (if sending from EC2/Lambda)
- After that: $0.10 per 1,000 emails

API Gateway:

- First 1 million requests/month: FREE
- After that: $3.50 per million

Lambda:

- First 1 million requests/month: FREE
- 400,000 GB-seconds free tier

**Expected cost for typical usage: $0/month** (within free tier)
