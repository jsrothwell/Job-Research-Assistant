// Side panel JavaScript
(function() {
  'use strict';

  const elements = {
    loading: document.getElementById('loading'),
    noData: document.getElementById('no-data'),
    content: document.getElementById('content'),
    companyName: document.getElementById('company-name'),
    jobTitle: document.getElementById('job-title'),
    location: document.getElementById('location'),
    newsContainer: document.getElementById('news-container'),
    linkGlassdoor: document.getElementById('link-glassdoor'),
    linkLinkedIn: document.getElementById('link-linkedin'),
    linkCrunchbase: document.getElementById('link-crunchbase'),
    linkNews: document.getElementById('link-news'),
    linkSalary: document.getElementById('link-salary'),
    linkGoogle: document.getElementById('link-google')
  };

  function showLoading() {
    elements.loading.style.display = 'block';
    elements.noData.style.display = 'none';
    elements.content.style.display = 'none';
  }

  function showNoData() {
    elements.loading.style.display = 'none';
    elements.noData.style.display = 'block';
    elements.content.style.display = 'none';
  }

  function showContent() {
    elements.loading.style.display = 'none';
    elements.noData.style.display = 'none';
    elements.content.style.display = 'block';
  }

  function displayCompanyData(data) {
    if (!data) {
      showNoData();
      return;
    }

    showContent();

    // Update basic info
    elements.companyName.textContent = data.companyName;
    elements.jobTitle.textContent = data.jobTitle;
    elements.location.textContent = data.location;

    // Update quick links
    if (data.research && data.research.searchLinks) {
      const links = data.research.searchLinks;
      elements.linkGlassdoor.href = links.glassdoor;
      elements.linkLinkedIn.href = links.linkedin;
      elements.linkCrunchbase.href = links.crunchbase;
      elements.linkNews.href = links.news;
      elements.linkSalary.href = links.salary;
      elements.linkGoogle.href = links.google;
    }

    // Display news
    displayNews(data.research?.news || []);
  }

  function displayNews(newsArticles) {
    if (!newsArticles || newsArticles.length === 0) {
      elements.newsContainer.innerHTML = '<p class="no-news">No recent news found. Click "Recent News" above to search manually.</p>';
      return;
    }

    const newsHTML = newsArticles.map(article => `
      <div class="news-item">
        <h4><a href="${article.url}" target="_blank">${escapeHtml(article.title)}</a></h4>
        <p class="news-meta">
          ${article.source?.name || 'Unknown Source'} • 
          ${formatDate(article.publishedAt)}
        </p>
        ${article.description ? `<p class="news-description">${escapeHtml(article.description)}</p>` : ''}
      </div>
    `).join('');

    elements.newsContainer.innerHTML = newsHTML;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function formatDate(dateString) {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) return 'Today';
      if (diffDays === 1) return 'Yesterday';
      if (diffDays < 7) return `${diffDays} days ago`;
      if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
      
      return date.toLocaleDateString();
    } catch (e) {
      return dateString;
    }
  }

  async function loadCurrentData() {
    try {
      // Try to get from storage first
      const result = await chrome.storage.local.get(['currentCompanyData']);
      if (result.currentCompanyData) {
        displayCompanyData(result.currentCompanyData);
      } else {
        // Ask background for current data
        chrome.runtime.sendMessage({ type: 'GET_COMPANY_DATA' }, response => {
          if (response && response.data) {
            displayCompanyData(response.data);
          } else {
            showNoData();
          }
        });
      }
    } catch (error) {
      console.error('Error loading data:', error);
      showNoData();
    }
  }

  // Listen for updates from background
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'COMPANY_DATA_UPDATED') {
      displayCompanyData(message.data);
    }
  });

  // Listen for storage changes
  chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'local' && changes.currentCompanyData) {
      displayCompanyData(changes.currentCompanyData.newValue);
    }
  });

  // Initialize
  loadCurrentData();

  // Refresh button (optional)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'F5' || (e.ctrlKey && e.key === 'r')) {
      e.preventDefault();
      showLoading();
      loadCurrentData();
    }
  });

})();
