const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your actual API key
const BASE_URL = 'https://newsapi.org/v2/top-headlines?country=us';

const categorySelect = document.getElementById('categorySelect');
const newsContainer = document.getElementById('newsContainer');
const spinner = document.getElementById('spinner');
const errorDiv = document.getElementById('error');

// ========== 1. Fetch Top Headlines using .then().catch() ==========
function fetchTopHeadlines() {
  spinner.classList.remove('hidden');
  errorDiv.textContent = '';
  fetch(`${BASE_URL}&apiKey=${API_KEY}`)
    .then(response => response.json())
    .then(data => {
      if (data.status !== "ok") throw new Error(data.message || "Unknown error");
      renderNews(data.articles);
    })
    .catch(err => {
      errorDiv.textContent = "Error: " + err.message;
    })
    .finally(() => {
      spinner.classList.add('hidden');
    });
}

// ========== 2. Fetch Category News using Async/Await ==========
async function fetchCategoryNews(category) {
  spinner.classList.remove('hidden');
  errorDiv.textContent = '';

  try {
    const res = await fetch(`${BASE_URL}&category=${category}&apiKey=${API_KEY}`);
    const data = await res.json();

    if (data.status !== "ok") throw new Error(data.message || "Failed to fetch news");
    renderNews(data.articles);

    // Save category in sessionStorage
    sessionStorage.setItem('selectedCategory', category);
  } catch (err) {
    errorDiv.textContent = "Error: " + err.message;
  } finally {
    spinner.classList.add('hidden');
  }
}

// ========== 3. Handle Category Change ==========
function handleCategoryChange() {
  const category = categorySelect.value;
  if (category) {
    fetchCategoryNews(category);
  } else {
    fetchTopHeadlines();
  }
}

// ========== 4. Render News Cards ==========
function renderNews(articles) {
  newsContainer.innerHTML = ''; // Clear previous
  if (!articles.length) {
    newsContainer.innerHTML = '<p>No news found for this category.</p>';
    return;
  }

  articles.forEach(article => {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
      <img src="${article.urlToImage || 'https://via.placeholder.com/300x150'}" alt="News Image">
      <h3>${article.title}</h3>
      <p>${article.description || 'No description available.'}</p>
      <a href="${article.url}" target="_blank">Read more</a>
    `;
    newsContainer.appendChild(card);
  });
}

// ========== 5. Load from sessionStorage ==========
window.onload = () => {
  const lastCategory = sessionStorage.getItem('selectedCategory');
  if (lastCategory) {
    categorySelect.value = lastCategory;
    fetchCategoryNews(lastCategory);
  } else {
    fetchTopHeadlines();
  }
};
