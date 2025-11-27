// Background service worker
let currentCompanyData = null;

// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'COMPANY_DETECTED') {
    handleCompanyDetected(message.data);
  } else if (message.type === 'GET_COMPANY_DATA') {
    sendResponse({ data: currentCompanyData });
  } else if (message.type === 'FETCH_COMPANY_RESEARCH') {
    fetchCompanyResearch(message.companyName).then(data => {
      sendResponse({ data });
    });
    return true; // Will respond asynchronously
  }
});

async function handleCompanyDetected(companyInfo) {
  console.log('Researching company:', companyInfo.companyName);
  
  // Fetch all company data
  const research = await fetchCompanyResearch(companyInfo.companyName);
  
  currentCompanyData = {
    ...companyInfo,
    research
  };
  
  // Save to storage
  await chrome.storage.local.set({ currentCompanyData });
  
  // Notify sidepanel if open
  chrome.runtime.sendMessage({
    type: 'COMPANY_DATA_UPDATED',
    data: currentCompanyData
  }).catch(() => {
    // Sidepanel might not be open, that's okay
  });
}

async function fetchCompanyResearch(companyName) {
  const research = {
    companyName,
    news: [],
    reviews: null,
    funding: null,
    employees: null,
    salary: null,
    searchLinks: generateSearchLinks(companyName)
  };

  // Fetch data from various sources in parallel
  const promises = [
    fetchCompanyNews(companyName),
    fetchGlassdoorData(companyName),
    fetchCrunchbaseData(companyName),
    fetchLinkedInData(companyName)
  ];

  try {
    const results = await Promise.allSettled(promises);
    
    if (results[0].status === 'fulfilled') research.news = results[0].value;
    if (results[1].status === 'fulfilled') research.reviews = results[1].value;
    if (results[2].status === 'fulfilled') research.funding = results[2].value;
    if (results[3].status === 'fulfilled') research.employees = results[3].value;
  } catch (error) {
    console.error('Error fetching research:', error);
  }

  return research;
}

async function fetchCompanyNews(companyName) {
  // Using News API (you'll need to sign up for a free API key at newsapi.org)
  const API_KEY = 'YOUR_NEWS_API_KEY_HERE'; // Replace with your key
  
  if (API_KEY === 'YOUR_NEWS_API_KEY_HERE') {
    return [{
      title: 'News API key not configured',
      description: 'Add your NewsAPI key to background.js to see recent news',
      url: 'https://newsapi.org/register',
      publishedAt: new Date().toISOString(),
      source: { name: 'Setup Required' }
    }];
  }

  try {
    const url = `https://newsapi.org/v2/everything?q="${encodeURIComponent(companyName)}"&sortBy=publishedAt&language=en&pageSize=5&apiKey=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.articles) {
      return data.articles.slice(0, 5);
    }
  } catch (error) {
    console.error('Error fetching news:', error);
  }
  
  return [];
}

async function fetchGlassdoorData(companyName) {
  // Glassdoor doesn't have a public API
  // This returns a search link instead
  return {
    rating: null,
    reviews: null,
    searchUrl: `https://www.glassdoor.com/Search/results.htm?keyword=${encodeURIComponent(companyName)}`
  };
}

async function fetchCrunchbaseData(companyName) {
  // Crunchbase API requires a paid subscription
  // This returns a search link instead
  return {
    funding: null,
    searchUrl: `https://www.crunchbase.com/textsearch?q=${encodeURIComponent(companyName)}`
  };
}

async function fetchLinkedInData(companyName) {
  // LinkedIn doesn't provide public API access for this
  // Returns search link
  return {
    employees: null,
    searchUrl: `https://www.linkedin.com/search/results/companies/?keywords=${encodeURIComponent(companyName)}`
  };
}

function generateSearchLinks(companyName) {
  const encoded = encodeURIComponent(companyName);
  return {
    glassdoor: `https://www.glassdoor.com/Search/results.htm?keyword=${encoded}`,
    linkedin: `https://www.linkedin.com/search/results/companies/?keywords=${encoded}`,
    crunchbase: `https://www.crunchbase.com/textsearch?q=${encoded}`,
    google: `https://www.google.com/search?q=${encoded}+company+reviews`,
    news: `https://www.google.com/search?q=${encoded}+company+news&tbm=nws`,
    salary: `https://www.glassdoor.com/Salary/${encoded.replace(/%20/g, '-')}-Salaries-E.htm`
  };
}

// Open side panel when extension icon is clicked
chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ windowId: tab.windowId });
});
