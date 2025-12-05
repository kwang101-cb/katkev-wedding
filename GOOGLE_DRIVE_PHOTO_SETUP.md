# Google Drive Photo Upload Setup Guide

Follow these steps to connect your photo upload page to Google Drive.

## Step 1: Create a Google Drive Folder

1. Go to [Google Drive](https://drive.google.com)
2. Create a new folder for wedding photos
3. Name it "Wedding Photos - Kat & Kev" (or whatever you prefer)
4. Right-click the folder and click **Share**
5. Make note of the folder ID from the URL (it's the long string after `/folders/`)
   - Example: `https://drive.google.com/drive/folders/1ABC123xyz...` → Folder ID is `1ABC123xyz...`

## Step 2: Create Google Apps Script

1. Go to [Google Apps Script](https://script.google.com)
2. Click **New Project**
3. Delete any existing code
4. Paste the following code:

```javascript
function doPost(e) {
  try {
    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);

    // Your Google Drive folder ID (replace with your actual folder ID)
    var folderId = 'YOUR_FOLDER_ID_HERE';
    var folder = DriveApp.getFolderById(folderId);

    // Decode the base64 image data
    var fileBlob = Utilities.newBlob(
      Utilities.base64Decode(data.fileData),
      data.mimeType,
      data.fileName
    );

    // Create the file in Google Drive
    var file = folder.createFile(fileBlob);

    // Optionally, add metadata to the file description
    file.setDescription(
      'Uploaded by: ' + data.uploaderName +
      ' on ' + data.timestamp
    );

    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'fileId': file.getId(),
      'fileName': data.fileName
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

5. **Important:** Replace `'YOUR_FOLDER_ID_HERE'` with your actual folder ID from Step 1
6. Click **Save** (💾 icon) and name it "Photo Upload Handler"

## Step 3: Deploy as Web App

1. Click **Deploy** → **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Select **Web app**
4. Configure the deployment:
   - **Description**: "Photo Upload Handler"
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
5. Click **Deploy**
6. You may need to authorize the script:
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** → **Go to Photo Upload Handler (unsafe)**
   - Click **Allow**
   - Note: You may see a warning about Google Drive access - this is expected since the script needs to create files
7. Copy the **Web app URL** (it will look like: `https://script.google.com/macros/s/XXXXX/exec`)

## Step 4: Update Your Website

1. Open `src/pages/PhotosPage.tsx`
2. Find this line near the top:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE'
   ```
3. Replace `'YOUR_GOOGLE_SCRIPT_URL_HERE'` with your copied Web app URL:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/XXXXX/exec'
   ```
4. Save the file

## Step 5: Test Your Photo Upload

1. Run your development server: `npm run dev`
2. Navigate to the Photos page
3. Enter your name and select a photo
4. Click "Upload Photos"
5. Check your Google Drive folder - you should see the uploaded photo!

## Troubleshooting

### Photos aren't appearing in Google Drive
- Make sure you replaced `YOUR_FOLDER_ID_HERE` with your actual folder ID
- Verify the folder ID is correct by visiting the folder URL in Google Drive
- Check that you authorized Google Drive access when deploying the script

### "Error uploading photos" message
- Double-check the Web app URL is correct in `PhotosPage.tsx`
- Make sure there are no extra spaces in the URL
- Verify the script is deployed (not just saved)
- Try redeploying the script

### Upload works but file names are wrong
- Make sure the file input in the form has `accept="image/*"` attribute
- Check that your browser supports the File API

### Need to update the script
1. Make changes in the Apps Script editor
2. Click **Deploy** → **Manage deployments**
3. Click the edit icon (pencil) on your deployment
4. Click **Version** → **New version**
5. Click **Deploy**
6. The Web app URL stays the same, no need to update your code!

## Optional: Organize Photos by Date

You can modify the script to automatically organize photos into subfolders by date:

```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var folderId = 'YOUR_FOLDER_ID_HERE';
    var mainFolder = DriveApp.getFolderById(folderId);

    // Create a subfolder for today's date
    var today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    var subfolders = mainFolder.getFoldersByName(today);
    var dateFolder;

    if (subfolders.hasNext()) {
      dateFolder = subfolders.next();
    } else {
      dateFolder = mainFolder.createFolder(today);
    }

    // Decode and create file in date folder
    var fileBlob = Utilities.newBlob(
      Utilities.base64Decode(data.fileData),
      data.mimeType,
      data.fileName
    );

    var file = dateFolder.createFile(fileBlob);
    file.setDescription(
      'Uploaded by: ' + data.uploaderName +
      ' on ' + data.timestamp
    );

    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'fileId': file.getId(),
      'fileName': data.fileName
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      'result': 'error',
      'error': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

## Optional: Email Notifications for Photo Uploads

Add email notifications to get notified when guests upload photos:

```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var folderId = 'YOUR_FOLDER_ID_HERE';
    var folder = DriveApp.getFolderById(folderId);

    var fileBlob = Utilities.newBlob(
      Utilities.base64Decode(data.fileData),
      data.mimeType,
      data.fileName
    );

    var file = folder.createFile(fileBlob);
    file.setDescription(
      'Uploaded by: ' + data.uploaderName +
      ' on ' + data.timestamp
    );

    // Send email notification
    MailApp.sendEmail({
      to: 'your-email@example.com',  // Replace with your email
      subject: 'New Wedding Photo Uploaded by ' + data.uploaderName,
      body: 'A new photo has been uploaded!\n\n' +
            'File name: ' + data.fileName + '\n' +
            'Uploaded by: ' + data.uploaderName + '\n' +
            'Time: ' + data.timestamp + '\n\n' +
            'View in Drive: https://drive.google.com/file/d/' + file.getId()
    });

    return ContentService.createTextOutput(JSON.stringify({
      'result': 'success',
      'fileId': file.getId(),
      'fileName': data.fileName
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

## Tips for Managing Photos

- **Viewing uploaded photos**: You can view all photos directly in your Google Drive folder
- **Downloading all photos**: Right-click the folder → Download to get a zip file
- **Sharing with family**: Share the Google Drive folder with family members so they can view all the photos
- **Storage**: Free Google accounts have 15GB of storage. If you expect lots of photos, consider upgrading or using a dedicated Google account

## Privacy & Security

- The script is executed under your Google account
- Only you have access to the Google Drive folder (unless you explicitly share it)
- Guests only get a one-way upload link - they cannot view other photos or delete files
- The "Anyone" access setting only allows guests to execute the upload function, not access your Drive
