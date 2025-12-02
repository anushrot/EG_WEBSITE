const AWS = require('aws-sdk');
const ses = new AWS.SES({ region: process.env.AWS_REGION || 'us-east-1' });

/**
 * Lambda function to handle contact form submissions
 * Sends emails to partner@elamglobal.com via AWS SES
 */
exports.handler = async (event) => {
    console.log('Received event:', JSON.stringify(event, null, 2));

    // Handle CORS preflight
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Allow-Methods': 'POST, OPTIONS'
            },
            body: ''
        };
    }

    try {
        // Parse form data
        const body = JSON.parse(event.body);
        const { firstName, lastName, email, phone, jobTitle, company, country, message } = body;

        // Validate required fields
        if (!firstName || !lastName || !email || !phone || !jobTitle || !company || !country) {
            return {
                statusCode: 400,
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Headers': 'Content-Type'
                },
                body: JSON.stringify({
                    message: 'Missing required fields'
                })
            };
        }

        // Email parameters
        const params = {
            Destination: {
                ToAddresses: ['partner@elamglobal.com']
            },
            Message: {
                Body: {
                    Html: {
                        Charset: 'UTF-8',
                        Data: `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; text-align: center; }
        .content { background: #f9f9f9; padding: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #555; }
        .value { margin-top: 5px; }
        .footer { text-align: center; padding: 20px; color: #888; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>New Contact Form Submission</h1>
            <p>ELAM GLOBAL Website</p>
        </div>
        <div class="content">
            <div class="field">
                <div class="label">Name:</div>
                <div class="value">${firstName} ${lastName}</div>
            </div>
            <div class="field">
                <div class="label">Email:</div>
                <div class="value"><a href="mailto:${email}">${email}</a></div>
            </div>
            <div class="field">
                <div class="label">Phone:</div>
                <div class="value">${phone}</div>
            </div>
            <div class="field">
                <div class="label">Job Title:</div>
                <div class="value">${jobTitle}</div>
            </div>
            <div class="field">
                <div class="label">Company:</div>
                <div class="value">${company}</div>
            </div>
            <div class="field">
                <div class="label">Country:</div>
                <div class="value">${country}</div>
            </div>
            ${message ? `
            <div class="field">
                <div class="label">Message:</div>
                <div class="value">${message.replace(/\n/g, '<br>')}</div>
            </div>
            ` : ''}
        </div>
        <div class="footer">
            <p>This email was sent from the ELAM GLOBAL website contact form.</p>
            <p>Submitted on ${new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles', timeZoneName: 'short' })}</p>
        </div>
    </div>
</body>
</html>
                        `
                    },
                    Text: {
                        Charset: 'UTF-8',
                        Data: `
New Contact Form Submission - ELAM GLOBAL

Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone}
Job Title: ${jobTitle}
Company: ${company}
Country: ${country}
${message ? `\nMessage:\n${message}` : ''}

---
Submitted on ${new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles', timeZoneName: 'short' })}
                        `
                    }
                },
                Subject: {
                    Charset: 'UTF-8',
                    Data: `New Contact: ${firstName} ${lastName} from ${company}`
                }
            },
            Source: process.env.SES_FROM_EMAIL || 'noreply@elamglobal.com',
            ReplyToAddresses: [email]
        };

        // Send email
        const result = await ses.sendEmail(params).promise();
        console.log('Email sent successfully:', result.MessageId);

        return {
            statusCode: 200,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Allow-Methods': 'POST, OPTIONS'
            },
            body: JSON.stringify({
                message: 'Email sent successfully',
                messageId: result.MessageId
            })
        };

    } catch (error) {
        console.error('Error processing request:', error);

        return {
            statusCode: 500,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Content-Type'
            },
            body: JSON.stringify({
                message: 'Failed to send email',
                error: error.message
            })
        };
    }
};
