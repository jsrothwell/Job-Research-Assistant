// Content script that runs on job posting pages
(function() {
  'use strict';

  // Configuration for different job sites
  const siteConfigs = {
    'linkedin.com': {
      companySelector: '.job-details-jobs-unified-top-card__company-name, .topcard__org-name-link, .jobs-unified-top-card__company-name a',
      titleSelector: '.job-details-jobs-unified-top-card__job-title, .topcard__title, .jobs-unified-top-card__job-title',
      locationSelector: '.job-details-jobs-unified-top-card__bullet, .topcard__flavor--bullet, .jobs-unified-top-card__bullet'
    },
    'indeed.com': {
      companySelector: '[data-company-name="true"], .jobsearch-InlineCompanyRating-companyHeader a, .jobsearch-CompanyInfoContainer a',
      titleSelector: '.jobsearch-JobInfoHeader-title, h1.jobsearch-JobInfoHeader-title',
      locationSelector: '.jobsearch-JobInfoHeader-subtitle div, .jobsearch-DesktopStickyContainer-subtitle'
    },
    'glassdoor.com': {
      companySelector: '[data-test="employerName"], .employer-name, .e1tk4kwz1',
      titleSelector: '[data-test="jobTitle"], .job-title, .e1tk4kwz5',
      locationSelector: '[data-test="location"], .job-location'
    },
    'monster.com': {
      companySelector: '.company-name, [data-test-id="companyName"]',
      titleSelector: '.job-title, h1[data-test-id="jobTitle"]',
      locationSelector: '.location, [data-test-id="location"]'
    },
    'ziprecruiter.com': {
      companySelector: '.hiring_company_text, [data-test="companyName"]',
      titleSelector: '.job_title, h1.job-title',
      locationSelector: '.location, .job-location'
    },
    'dice.com': {
      companySelector: '.employer, [data-cy="companyNameLink"]',
      titleSelector: '.jobTitle, h1[data-cy="jobTitle"]',
      locationSelector: '.location, [data-cy="location"]'
    },
    'lever.co': {
      companySelector: '.company-name, .main-header-text',
      titleSelector: '.posting-headline h2, .job-title',
      locationSelector: '.location, .posting-categories .location'
    },
    'ashbyhq.com': {
      companySelector: '.ashby-job-posting-heading__company-name',
      titleSelector: '.ashby-job-posting-heading__title',
      locationSelector: '.ashby-job-posting-info-item'
    },
    'greenhouse.io': {
      companySelector: '#header .company-name',
      titleSelector: '.app-title, h1.app-title',
      locationSelector: '.location'
    }
  };

  function getCurrentSiteConfig() {
    const hostname = window.location.hostname;
    for (const [site, config] of Object.entries(siteConfigs)) {
      if (hostname.includes(site)) {
        return config;
      }
    }
    return null;
  }

  function extractText(selector) {
    const element = document.querySelector(selector);
    return element ? element.textContent.trim() : null;
  }

  function extractCompanyInfo() {
    const config = getCurrentSiteConfig();
    if (!config) return null;

    const companyName = extractText(config.companySelector);
    const jobTitle = extractText(config.titleSelector);
    const location = extractText(config.locationSelector);

    if (!companyName) return null;

    return {
      companyName: companyName,
      jobTitle: jobTitle || 'Unknown Position',
      location: location || 'Location not specified',
      url: window.location.href,
      timestamp: Date.now()
    };
  }

  function sendCompanyInfoToBackground() {
    const info = extractCompanyInfo();
    if (info) {
      console.log('Job Research Assistant: Found company -', info.companyName);
      chrome.runtime.sendMessage({
        type: 'COMPANY_DETECTED',
        data: info
      });
    }
  }

  // Initial extraction
  setTimeout(sendCompanyInfoToBackground, 1000);

  // Watch for dynamic content changes
  const observer = new MutationObserver((mutations) => {
    sendCompanyInfoToBackground();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Listen for URL changes (SPAs)
  let lastUrl = location.href;
  new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      setTimeout(sendCompanyInfoToBackground, 1500);
    }
  }).observe(document, { subtree: true, childList: true });

})();
