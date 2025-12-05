# Google Sheets RSVP Setup Guide

Follow these steps to connect your RSVP form to Google Sheets.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Wedding RSVP Responses" (or whatever you prefer)
4. In the first row, add these headers:
   - Column A: `Timestamp`
   - Column B: `Name`
   - Column C: `Attending`
   - Column D: `Plus One`
   - Column E: `Plus One Name`
   - Column F: `Dietary Preference`
   - Column G: `Plus One Dietary Preference`

## Step 2: Create Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code
3. Paste the following code:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);

    // Add a new row with the data
    sheet.appendRow([
      data.timestamp,
      data.name,
      data.attending,
      data.plusOne,
      data.plusOneName,
      data.dietaryPreference,
      data.plusOneDietaryPreference
    ]);

    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'row': sheet.getLastRow()
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'error': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click **Save** (💾 icon) and name it "RSVP Handler"

## Step 3: Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Select **Web app**
4. Configure the deployment:
   - **Description**: "RSVP Form Handler"
   - **Execute as**: Me (your email)
   - **Who has acces2s**: Anyone
5. Click **Deploy**
6. You may need to authorize the script:
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** → **Go to [project name] (unsafe)**
   - Click **Allow**
7. Copy the **Web app URL** (it will look like: `https://script.google.com/macros/s/XXXXX/exec`)

## Step 4: Update Your Website

1. Open `src/pages/RSVPPage.tsx`
2. Find this line near the top:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE'
   ```
3. Replace `'YOUR_GOOGLE_SCRIPT_URL_HERE'` with your copied Web app URL:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/XXXXX/exec'
   ```
4. Save the file

## Step 5: Test Your RSVP Form

1. Run your development server: `npm run dev`
2. Navigate to the RSVP page
3. Fill out the form and submit
4. Check your Google Sheet - you should see a new row with the submission!

## Troubleshooting

### Form submits but no data appears in sheet
- Make sure you deployed the script as **Anyone** can access
- Check that you authorized the script properly
- Try redeploying the script

### "Error submitting RSVP" message
- Double-check the Web app URL is correct
- Make sure there are no extra spaces in the URL
- Verify the script is deployed (not just saved)

### Need to update the script
1. Make changes in the Apps Script editor
2. Click **Deploy** → **Manage deployments**
3. Click the edit icon (pencil) on your deployment
4. Click **Version** → **New version**
5. Click **Deploy**
6. The Web app URL stays the same, no need to update your code!

## Optional: Set Up Email Notifications

Add this to your Apps Script to get email notifications for each RSVP:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp,
      data.name,
      data.attending,
      data.plusOne,
      data.plusOneName,
      data.dietaryPreference,
      data.plusOneDietaryPreference
    ]);

    // Send email notification
    var emailBody = 'New RSVP received!\n\n' +
                   'Name: ' + data.name + '\n' +
                   'Attending: ' + data.attending + '\n' +
                   'Plus One: ' + data.plusOne + '\n' +
                   'Plus One Name: ' + data.plusOneName + '\n' +
                   'Dietary: ' + data.dietaryPreference + '\n' +
                   'Guest Dietary: ' + data.plusOneDietaryPreference + '\n' +
                   'Time: ' + data.timestamp;

    MailApp.sendEmail({
      to: 'your-email@example.com',  // Replace with your email
      subject: 'New Wedding RSVP from ' + data.name,
      body: emailBody
    });

    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'row': sheet.getLastRow()
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'error': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

Replace `'your-email@example.com'` with your actual email address.
