const { test, expect } = require('@playwright/test');

/*test('navigate to dynamic table and extract data', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/dynamic-table');

  // Wait for the table to load
  await page.waitForSelector('table');

  // Get the table
  const table = page.locator('table');

  // Get headers
  const headers = table.locator('rowgroup').first().locator('columnheader');
  const headerTexts = await headers.allTextContents();
  console.log('Headers:', headerTexts);

  const cpuIndex = headerTexts.indexOf('CPU');
  console.log('CPU column index:', cpuIndex);

  // Get the data rowgroup (second rowgroup)
  const dataRowgroup = table.locator('rowgroup').nth(1);

  // Get all rows in data rowgroup
  const rows = dataRowgroup.locator('tr');

  const rowCount = await rows.count();

  console.log('All rows and columns:');
  const allData = [];

  for (let i = 0; i < rowCount; i++) {
    const cells = rows.nth(i).locator('td');
    const cellTexts = await cells.allTextContents();
    allData.push(cellTexts);
    console.log(`Row ${i + 1}:`, cellTexts);
  }

  // Find Chrome's CPU value
  let chromeCpu = null;
  for (const row of allData) {
    if (row.includes('Chrome')) {
      chromeCpu = row[cpuIndex];
      break;
    }
  }

  console.log('Chrome CPU value:', chromeCpu);

  // Also get the label value
  const label = page.locator('p:has-text("Chrome CPU:")');
  const labelText = await label.textContent();
  console.log('Chrome CPU label:', labelText.trim());
});*/

// This test captures all values from a table and prints them, along with a specific value based on row and column indices.
test('Capture and print table values', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/tables');

  // 1. Locate the table and its rows
  const table = page.locator('#table1'); // Use a more specific selector if needed
  const rows = table.locator('tr');
  const rowCount = await rows.count();
  
  let tableData = [];

  // 2. Iterate through all rows and columns
  for (let i = 0; i < rowCount; i++) {
    const cells = rows.nth(i).locator('td, th'); // Capture both header and data cells
    const cellCount = await cells.count();
    let rowData = [];

    for (let j = 0; j < cellCount; j++) {
      const cellText = await cells.nth(j).innerText();
      rowData.push(cellText.trim());
    }
    tableData.push(rowData);
  }

  // 3. Print all captured data
  //console.log('Complete Table Data:', tableData);

  // 4. Print a particular value (e.g., Row index 1, Column index 0)
  // Indices are 0-based: [row][column]
  const specificValue = tableData[3][0]+tableData[3][1]; // Adjust indices as needed based on the table structure
  console.log(`Value at Row 4, Column 1 + Column 2 is: ${specificValue}`);
});
