/**
 * ELAM GLOBAL Contact Form Handler
 * Cloudflare Worker for processing contact form submissions
 * 
 * Sends emails via Resend API to partner@elamglobal.com
 */

export default {
  async fetch(request, env) {
    // Handle CORS preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    // Only allow POST requests
    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed' }, 405);
    }

    try {
      const data = await request.json();

      // Validate required fields
      const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'jobTitle', 'company', 'country'];
      const missingFields = requiredFields.filter(field => !data[field]?.trim());

      if (missingFields.length > 0) {
        return jsonResponse({
          error: 'Missing required fields',
          fields: missingFields
        }, 400);
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        return jsonResponse({ error: 'Invalid email format' }, 400);
      }

      // Build email HTML
      const emailHtml = buildEmailHtml(data);
      const emailText = buildEmailText(data);

      // Send email via Resend API
      const emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'ELAM GLOBAL Website <noreply@elamglobal.com>',
          to: ['partner@elamglobal.com'],
          reply_to: data.email,
          subject: `New Contact: ${data.firstName} ${data.lastName} from ${data.company}`,
          html: emailHtml,
          text: emailText,
        }),
      });

      if (!emailResponse.ok) {
        const errorData = await emailResponse.json().catch(() => ({}));
        console.error('Resend API error:', errorData);
        throw new Error('Failed to send email');
      }

      const result = await emailResponse.json();

      return jsonResponse({
        success: true,
        message: 'Your message has been sent successfully',
        messageId: result.id
      });

    } catch (error) {
      console.error('Contact form error:', error);
      return jsonResponse({
        error: 'Failed to send message. Please try again or contact us directly at partner@elamglobal.com'
      }, 500);
    }
  },
};

/**
 * Helper function to create JSON responses with CORS headers
 */
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

/**
 * Build HTML email template
 */
function buildEmailHtml(data) {
  const timestamp = new Date().toLocaleString('en-US', {
    timeZone: 'America/New_York',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
    
    <!-- Header -->
    <div style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 30px; text-align: center;">
      <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;">
        New Contact Form Submission
      </h1>
      <p style="color: #a0a0a0; margin: 10px 0 0 0; font-size: 14px;">
        ${timestamp}
      </p>
    </div>

    <!-- Content -->
    <div style="padding: 30px;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666; width: 120px;">Name</td>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333; font-weight: 500;">${data.firstName} ${data.lastName}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666;">Email</td>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
            <a href="mailto:${data.email}" style="color: #2563eb; text-decoration: none;">${data.email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666;">Phone</td>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">${data.phone}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666;">Job Title</td>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">${data.jobTitle}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666;">Company</td>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333; font-weight: 500;">${data.company}</td>
        </tr>
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #666;">Country</td>
          <td style="padding: 12px 0; border-bottom: 1px solid #eee; color: #333;">${data.country}</td>
        </tr>
      </table>

      ${data.message ? `
      <div style="margin-top: 25px; padding: 20px; background-color: #f8f9fa; border-radius: 6px; border-left: 4px solid #2563eb;">
        <h3 style="margin: 0 0 10px 0; color: #333; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Message</h3>
        <p style="margin: 0; color: #555; line-height: 1.6; white-space: pre-wrap;">${data.message}</p>
      </div>
      ` : ''}

      <div style="margin-top: 25px; text-align: center;">
        <a href="mailto:${data.email}" style="display: inline-block; padding: 12px 30px; background-color: #2563eb; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: 500;">
          Reply to ${data.firstName}
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="background-color: #f8f9fa; padding: 20px; text-align: center; border-top: 1px solid #eee;">
      <p style="margin: 0; color: #888; font-size: 12px;">
        This email was sent from the ELAM GLOBAL website contact form.
      </p>
    </div>
  </div>
</body>
</html>
  `.trim();
}

/**
 * Build plain text email fallback
 */
function buildEmailText(data) {
  const timestamp = new Date().toLocaleString('en-US', {
    timeZone: 'America/New_York',
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return `
NEW CONTACT FORM SUBMISSION
${timestamp}

CONTACT DETAILS
---------------
Name: ${data.firstName} ${data.lastName}
Email: ${data.email}
Phone: ${data.phone}
Job Title: ${data.jobTitle}
Company: ${data.company}
Country: ${data.country}

${data.message ? `MESSAGE\n-------\n${data.message}` : ''}

---
This email was sent from the ELAM GLOBAL website contact form.
  `.trim();
}
