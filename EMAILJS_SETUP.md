# EmailJS Setup Guide for SHREENcare Checkout

This guide will help you set up email notifications for new orders.

## Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email

## Step 2: Create Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Connect your email account
5. Note down the **Service ID** (something like "service_xxxxx")

## Step 3: Create Email Template
1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Use this template structure:

**Subject:**
```
New Order from {{from_name}} - SHREENcare
```

**HTML Body:**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Order - SHREENcare</title>
</head>
<body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <h1 style="color: #ec4899;">New Order Received!</h1>

    <h2>Customer Information:</h2>
    <p><strong>Name:</strong> {{customer_name}}</p>
    <p><strong>Email:</strong> {{customer_email}}</p>
    <p><strong>Phone:</strong> {{customer_phone}}</p>
    <p><strong>Address:</strong> {{customer_address}}</p>
    <p><strong>City:</strong> {{customer_city}}</p>
    <p><strong>Notes:</strong> {{customer_notes}}</p>

    <h2>Order Details:</h2>
    <pre style="background: #f5f5f5; padding: 15px; border-radius: 5px; white-space: pre-wrap;">{{order_items}}</pre>

    <h2>Total: {{order_total}}</h2>
    <p><strong>Order Date:</strong> {{order_date}}</p>

    <hr>
    <p style="color: #666; font-size: 12px;">
        This order was placed through the SHREENcare website.
    </p>
</body>
</html>
```

4. Save the template and note down the **Template ID** (something like "template_xxxxx")

## Step 4: Get Your Public Key
1. Go to "Account" in your EmailJS dashboard
2. Find your **Public Key** (something like "xxxxxxxxxxxxxx")

## Step 5: Update Your Code
In `src/pages/CheckoutPage.jsx`, replace these placeholder values:

```javascript
// Replace these with your actual EmailJS credentials
const serviceId = 'YOUR_SERVICE_ID';  // ← Replace with your Service ID
const templateId = 'YOUR_TEMPLATE_ID'; // ← Replace with your Template ID
const publicKey = 'YOUR_PUBLIC_KEY'; // ← Replace with your Public Key
```

And also update the initialization:
```javascript
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // ← Replace with your Public Key
```

## Step 6: Test
1. Place a test order on your website
2. Check your email (shreencare@gmail.com) for the order notification
3. Check browser console for any error messages

## Troubleshooting

### "Failed to send order" Error
- **Cause**: EmailJS credentials not configured
- **Solution**: Follow steps 1-5 above to set up EmailJS

### "Invalid service ID" Error
- **Cause**: Wrong service ID
- **Solution**: Double-check your service ID in EmailJS dashboard

### "Template not found" Error
- **Cause**: Wrong template ID or template not created
- **Solution**: Verify template ID and ensure template exists

### "User ID is required" Error
- **Cause**: Wrong public key
- **Solution**: Use the correct public key from EmailJS account

### Emails not being received
- **Cause**: Email service configuration issues
- **Solution**: Check your email service setup in EmailJS

## Current Status
Until you complete the EmailJS setup, orders will be processed locally and you'll see a warning message. The order data will be logged to the browser console for testing purposes.

## Security Note
Keep your EmailJS credentials secure and never commit them to version control. Consider using environment variables for production.