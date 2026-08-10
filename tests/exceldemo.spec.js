const { test, expect } = require('@playwright/test');
const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

test('Download, Read and Upload Excel', async ({ page }) => {

    // Navigate to Selenium demo site
    await page.goto('https://selenium.qabible.in/index.php');

    // Click Table
    await page.getByRole('link', { name: 'Table' }).click();

    // Click Table Data Download
    await page.getByRole('link', { name: 'Table Data Download' }).click();

    // Download Excel
    const downloadPromise = page.waitForEvent('download');

    await page.getByRole('button', { name: 'Excel' }).click();

    const download = await downloadPromise;

    // Create downloads folder if it doesn't exist
    const downloadsDir = path.join(process.cwd(), 'downloads');

    if (!fs.existsSync(downloadsDir)) {
        fs.mkdirSync(downloadsDir, { recursive: true });
    }

    // File path
    const filePath = path.join(
        downloadsDir,
        download.suggestedFilename()
    );

    // Save downloaded file
    await download.saveAs(filePath);

    console.log("Downloaded File:", filePath);

    // Read Excel
    const workbook = XLSX.readFile(filePath);

    const worksheet = workbook.Sheets[workbook.SheetNames[0]];

    const data = XLSX.utils.sheet_to_json(worksheet);

    // Modify second row
    if (data.length > 1) {
        data[1].Office = "New York";
        data[1].Age = 48;
    }

    // Convert back to worksheet
    const updatedWorksheet = XLSX.utils.json_to_sheet(data);

    // Replace worksheet
    workbook.Sheets[workbook.SheetNames[0]] = updatedWorksheet;

    // Save updated Excel
    XLSX.writeFile(workbook, filePath);

    console.log("Excel updated successfully");

    // Navigate to The Internet - File Upload
    await page.goto('https://the-internet.herokuapp.com/upload');

    // Upload Excel file
    await page.locator('#file-upload').setInputFiles(filePath);

    // Click Upload
    await page.locator('#file-submit').click();

    // Verify upload success
    await expect(page.locator('h3')).toHaveText('File Uploaded!');

    // Verify uploaded file name
    await expect(page.locator('#uploaded-files')).toHaveText(
        path.basename(filePath)
    );

    console.log("File Uploaded Successfully");
});