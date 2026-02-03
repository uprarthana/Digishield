        document.addEventListener('DOMContentLoaded', () => {

            // --- CONFIGURATION ---
            // IMPORTANT: Replace with your own GNews API key.
            const GNEWS_API_KEY = '9f9a725cf16c160da14a55bca1879d57'; 
            const GNEWS_API_ENDPOINT = 'https://gnews.io/api/v4/search';
            const REFRESH_INTERVAL_MS = 120000; // 2 minutes

            const FALLBACK_IMAGE_URL = "data:image/svg+xml,%3Csvg width='400' height='200' xmlns='http://www.w3.org/2000/svg' role='img' aria-label='Placeholder: No Image' preserveAspectRatio='xMidYMid slice' focusable='false'%3E%3Ctitle%3EPlaceholder%3C/title%3E%3Crect width='100%25' height='100%25' fill='%23111827'%3E%3C/rect%3E%3Ctext x='50%25' y='50%25' fill='%239ca3af' dy='.3em' text-anchor='middle'%3ENo Image Available%3C/text%3E%3C/svg%3E";

            // --- DOM ELEMENTS ---
            const newsContainer = document.getElementById('news-container');
            const filterContainer = document.getElementById('filter-container');

            // --- STATE ---
            let activeFilter = 'General';
            let newsInterval;

            const filterKeywords = {
                'General': 'cybersecurity OR cybercrime OR "data breach"',
                'Hacking': 'hacking OR hacker',
                'Phishing': 'phishing OR "spear phishing"',
                'Ransomware': 'ransomware'
            };

            /**
             * Fetches real news from the GNews API.
             */
            const fetchRealNews = async () => {
                const query = filterKeywords[activeFilter];
                if (!query) return;

                newsContainer.innerHTML = '<p class="status-message">Fetching latest news...</p>';

                if (GNEWS_API_KEY === 'YOUR_GNEWS_API_KEY') {
                    displayError('GNews API Key not configured. Please add your GNews API key in the script section.');
                    return;
                }

                try {
                    const url = `${GNEWS_API_ENDPOINT}?q=${encodeURIComponent(query)}&lang=en&max=21&token=${GNEWS_API_KEY}`;
                    const response = await fetch(url);

                    if (!response.ok) {
                        const errorData = await response.json();
                        throw new Error(errorData.errors[0] || `HTTP error! status: ${response.status}`);
                    }

                    const data = await response.json();
                    // Map GNews article format to the one renderNews expects
                    const formattedArticles = data.articles.map(article => ({
                        ...article,
                        urlToImage: article.image
                    }));
                    renderNews(formattedArticles);

                } catch (error) {
                    console.error("Error fetching real news:", error);
                    displayError(`Failed to fetch news. ${error.message}. Check your API key or network connection.`);
                }
            };

            /**
             * Generates news articles using the Gemini API.
             */
            const generateNewsWithGemini = async () => {
                newsContainer.innerHTML = '<p class="status-message">Generating latest news with AI...</p>';
                try {
                    const prompt = "Generate a list of 5 recent and plausible cybersecurity news articles. For each article, provide a \"title\" and a short \"description\". The topics should be diverse, covering areas like new malware, data breaches, phishing campaigns, and cybersecurity policy.";

                    const chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
                    const payload = {
                        contents: chatHistory,
                        generationConfig: {
                            responseMimeType: "application/json",
                            responseSchema: {
                                type: "ARRAY",
                                items: {
                                    type: "OBJECT",
                                    properties: {
                                        "title": { "type": "STRING", "description": "The headline of the news article." },
                                        "description": { "type": "STRING", "description": "A short summary of the news article." }
                                    },
                                    required: ["title", "description"]
                                }
                            }
                        }
                    };

                    const apiKey = ""; // Gemini API key is handled by the environment
                    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;
                    
                    let response;
                    let retries = 3;
                    let delay = 1000;
                    // Exponential backoff for retries
                    while (retries > 0) {
                        response = await fetch(apiUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });

                        if (response.ok) break;
                        
                        if (response.status === 429 && retries > 1) { // Handle throttling
                            await new Promise(resolve => setTimeout(resolve, delay));
                            delay *= 2;
                            retries--;
                        } else {
                            throw new Error(`API request failed with status ${response.status}`);
                        }
                    }
                    
                    if (!response.ok) {
                        const errorText = await response.text();
                        throw new Error(`API request failed with status ${response.status}: ${errorText}`);
                    }

                    const result = await response.json();

                    if (result.candidates && result.candidates[0]?.content?.parts?.[0]) {
                        const jsonText = result.candidates[0].content.parts[0].text;
                        const articles = JSON.parse(jsonText);
                        
                        const articlesWithPlaceholders = articles.map(article => ({
                            ...article,
                            url: '#ai-article',
                            urlToImage: null
                        }));
                        renderNews(articlesWithPlaceholders);
                    } else {
                        throw new Error("Failed to parse AI-generated news from the API response.");
                    }

                } catch (error) {
                    console.error("Error generating news with Gemini:", error);
                    displayError(`Failed to generate news with AI. ${error.message}.`);
                }
            };

            /**
             * Renders the news articles to the DOM.
             * @param {Array} articles - An array of article objects.
             */
            const renderNews = (articles) => {
                newsContainer.innerHTML = ''; 

                if (!articles || articles.length === 0) {
                    newsContainer.innerHTML = '<p class="status-message">No articles found for this category.</p>';
                    return;
                }

                articles.forEach(article => {
                    if (article.title === '[Removed]') return;

                    const card = document.createElement('article');
                    card.className = 'news-card';

                    const imageUrl = article.urlToImage || FALLBACK_IMAGE_URL;
                    const description = article.description ? article.description.substring(0, 120) + '...' : 'No description available.';

                    card.innerHTML = `
                        <img src="${imageUrl}" class="news-image" alt="Article Image" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE_URL}';">
                        <div class="card-content">
                            <h2 class="news-title">${article.title}</h2>
                            <p class="news-description">${description}</p>
                            <a href="${article.url}" target="_blank" rel="noopener noreferrer" class="read-more-link">Read More &rarr;</a>
                        </div>
                    `;
                    newsContainer.appendChild(card);
                });
            };

            /**
             * Displays an error message in the news container.
             * @param {string} message - The error message to display.
             */
            const displayError = (message) => {
                newsContainer.innerHTML = `<p class="status-message error">${message}</p>`;
            };

            /**
             * Main function to decide which news source to use.
             */
            const getNews = () => {
                if (activeFilter === 'AI Generated') {
                    generateNewsWithGemini();
                } else {
                    fetchRealNews();
                }
            };

            /**
             * Sets up event listeners for the filter buttons.
             */
            const setupFilters = () => {
                filterContainer.addEventListener('click', (event) => {
                    if (event.target.classList.contains('filter-btn')) {
                        const currentActive = filterContainer.querySelector('.active');
                        if (currentActive) {
                            currentActive.classList.remove('active');
                        }
                        event.target.classList.add('active');

                        activeFilter = event.target.dataset.filter;
                        getNews();
                        resetAutoRefresh();
                    }
                });
            };
            
            /**
             * Resets the auto-refresh interval.
             */
            const resetAutoRefresh = () => {
                clearInterval(newsInterval);
                // Only auto-refresh for real news categories
                if (activeFilter !== 'AI Generated') {
                    newsInterval = setInterval(fetchRealNews, REFRESH_INTERVAL_MS);
                }
            };

            /**
             * Initializes the application.
             */
            const init = () => {
                setupFilters();
                getNews();
                resetAutoRefresh();
            };

            init();
        });