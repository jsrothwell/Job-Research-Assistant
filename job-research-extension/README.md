# Job Research Assistant - Browser Extension

A powerful browser extension that automatically researches companies when you view job postings, providing instant access to reviews, news, funding information, and more.

## Features

- 🔍 **Automatic Detection**: Detects when you're viewing a job posting on major job boards
- 📊 **Quick Links**: One-click access to Glassdoor reviews, LinkedIn profiles, Crunchbase data, and more
- 📰 **Recent News**: Automatically fetches the latest news about the company
- 💡 **Research Tips**: Built-in tips to help you research companies effectively
- 🎯 **Multi-Site Support**: Works on LinkedIn, Indeed, Glassdoor, Monster, ZipRecruiter, Dice, Lever, Ashby, and Greenhouse

## Supported Job Sites

- LinkedIn Jobs
- Indeed
- Glassdoor
- Monster
- ZipRecruiter
- Dice
- Lever.co
- Ashby HQ
- Greenhouse

## Installation

### Chrome Installation

1. **Download the extension**:
   - Download all files to a folder on your computer
   - Keep the folder structure intact

2. **Open Chrome Extensions page**:
   - Navigate to `chrome://extensions/`
   - Or click the three dots menu → Extensions → Manage Extensions

3. **Enable Developer Mode**:
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the extension**:
   - Click "Load unpacked"
   - Select the `job-research-extension` folder
   - The extension should now appear in your extensions list

5. **Pin the extension** (optional):
   - Click the puzzle piece icon in Chrome's toolbar
   - Find "Job Research Assistant"
   - Click the pin icon to keep it visible

### Firefox Installation

1. **Download the extension**:
   - Download all files to a folder on your computer
   - Keep the folder structure intact

2. **Open Firefox Add-ons page**:
   - Navigate to `about:debugging#/runtime/this-firefox`
   - Or type `about:debugging` in the address bar and click "This Firefox"

3. **Load the extension**:
   - Click "Load Temporary Add-on..."
   - Navigate to the `job-research-extension` folder
   - Select the `manifest.json` file
   - The extension should now appear in your add-ons list

**Note**: In Firefox, temporary extensions are removed when you close the browser. For permanent installation, you would need to sign the extension through Mozilla's AMO (Add-on Marketplace).

### Alternative Firefox Method (For Development)

1. Navigate to `about:config`
2. Search for `xpinstall.signatures.required`
3. Set it to `false` (only for Firefox Developer Edition or Nightly)
4. Package the extension as a .xpi file and install it

## Configuration

### Setting Up News API (Optional)

To enable the news feature:

1. Sign up for a free API key at [NewsAPI.org](https://newsapi.org/register)
2. Open `background.js`
3. Replace `YOUR_NEWS_API_KEY_HERE` with your actual API key:
   ```javascript
   const API_KEY = 'your-actual-api-key-here';
   ```
4. Reload the extension in your browser

**Note**: The extension works without an API key, but news features will show a setup message.

## Usage

### Basic Usage

1. **Browse job postings**: Navigate to any supported job site (LinkedIn, Indeed, etc.)
2. **Open the side panel**: Click the extension icon in your browser toolbar
3. **View research**: The extension automatically detects the company and displays relevant information

### Features in the Side Panel

- **Company Header**: Shows the company name, job title, and location
- **Quick Links**: Direct access to:
  - Glassdoor reviews and ratings
  - LinkedIn company profile
  - Crunchbase funding information
  - Recent news articles
  - Salary data
  - Google search results
- **Recent News**: Latest news articles about the company (when API key is configured)
- **Research Tips**: Helpful reminders about what to look for when researching

### Tips for Best Results

1. **Wait for page to load**: Give the job posting page a moment to fully load
2. **Check multiple sources**: Use the quick links to verify information across platforms
3. **Look for red flags**: Pay attention to news about layoffs, funding issues, or leadership changes
4. **Refresh if needed**: Press F5 or Ctrl+R in the side panel to refresh data

## File Structure

```
job-research-extension/
├── manifest.json          # Extension configuration
├── background.js          # Background service worker
├── content.js            # Content script for job pages
├── sidepanel.html        # Side panel UI
├── sidepanel.js          # Side panel logic
├── styles.css            # Styling
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md             # This file
```

## Troubleshooting

### Extension not detecting job postings

- Make sure you're on a supported job site
- Wait a few seconds for the page to fully load
- Try refreshing the page
- Check the browser console for errors (F12 → Console tab)

### Side panel not opening

- Click the extension icon in the toolbar
- Make sure the extension is enabled in your extensions settings
- Try reloading the extension

### News not showing

- Verify your NewsAPI key is correctly configured in `background.js`
- Check that your API key is valid and hasn't exceeded its rate limit
- Free tier allows 100 requests per day

### Firefox-specific issues

- Remember that temporary extensions are removed when Firefox closes
- For persistent installation, consider packaging and signing the extension
- Some features may behave slightly differently in Firefox vs Chrome

## Privacy

This extension:
- Only activates on job posting pages
- Does not collect or store personal information
- Does not track your browsing history
- Makes API calls only to fetch public company information
- Stores minimal data locally (current company info only)

## Limitations

- Free NewsAPI tier limits: 100 requests/day, 30 days of news history
- Glassdoor, Crunchbase, and LinkedIn data requires manual searching (no public APIs)
- Some job sites may update their HTML structure, requiring selector updates
- News quality depends on NewsAPI's coverage of the company

## Development

### Modifying Supported Sites

To add support for additional job sites, edit the `siteConfigs` object in `content.js`:

```javascript
'newsite.com': {
  companySelector: '.company-name-class',
  titleSelector: '.job-title-class',
  locationSelector: '.location-class'
}
```

### Adding More API Integrations

To integrate additional data sources:

1. Add a new fetch function in `background.js`
2. Call it in the `fetchCompanyResearch` function
3. Update the UI in `sidepanel.js` to display the new data

## Contributing

Feel free to:
- Add support for more job sites
- Integrate additional data sources
- Improve the UI/UX
- Fix bugs or improve performance

## License

This extension is provided as-is for personal and educational use.

## Future Enhancements

Potential improvements:
- Save researched companies to a database
- Add notes and ratings for each company
- Export research data to CSV
- Integration with additional data sources (Pitchbook, Owler, etc.)
- Salary comparison tools
- Interview preparation resources
- Application tracking integration

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify all files are in the correct location
3. Check browser console for error messages
4. Ensure you're using a supported browser version

## Version History

**v1.0.0** (Current)
- Initial release
- Support for 9 major job sites
- NewsAPI integration
- Quick links to major research platforms
- Side panel interface

---

Made with ❤️ for job seekers who want to make informed decisions
