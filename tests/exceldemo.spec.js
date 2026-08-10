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
    if (!fs.existsSync('./downloads')) {
        fs.mkdirSync('./downloads');
    }

    // File path
    const filePath = path.join(
        process.cwd(),
        'downloads',
        download.suggestedFilename()
    );

    // Save downloaded file
    await download.saveAs(filePath);

    console.log("Downloaded File :", filePath);

    // Read Excel
    const workbook = XLSX.readFile(filePath);

    const worksheet = workbook.Sheets[workbook.SheetNames[0]];

    const data = XLSX.utils.sheet_to_json(worksheet);
    // Modify one row
    data[1].Office = "New York";
    data[1].Age = 48;
    // Convert back to worksheet
    const updatedWorksheet = XLSX.utils.json_to_sheet(data);
    // Replace worksheet
    workbook.Sheets[workbook.SheetNames[0]] = updatedWorksheet;
    // Save the Excel file
    XLSX.writeFile(workbook, filePath);
    console.log("Excel updated successfully");
    // Navigate to Tiiny Host
    await page.goto('https://tiiny.host/');

    // Upload Excel
    await page.getByTestId('StyledDropzone-input-upload-file-documents').setInputFiles(filePath);

    // Enter email
    await page.getByPlaceholder('Email').fill('srusreekumar@gmail.com');

    // Click Continue
    await page.getByRole('button', { name: 'Continue' }).click();

    // Verify Success
    await expect(page.getByRole('heading', { name: 'Success' })).toBeVisible();
    await expect(page.locator('text=tiiny.site')).toBeVisible();
    await expect(page.getByText('is nearly live...')).toBeVisible();
    console.log("File Uploaded Successfully");
});