import axios from "axios";
import { useState, useEffect, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./app.css";

// SVG Icon Components for zero dependency support
const SearchIcon = ({ size = 18, className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const SunIcon = ({ size = 20, className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
);

const MoonIcon = ({ size = 20, className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
  </svg>
);

const BookmarkIcon = ({ size = 16, fill = "none", className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
  </svg>
);

const NewspaperIcon = ({ size = 26, className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path>
    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6Z"></path>
  </svg>
);

const ExternalLinkIcon = ({ size = 13, className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"></path>
  </svg>
);

const CalendarIcon = ({ size = 12, className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);

const AlertTriangleIcon = ({ size = 48, className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>
  </svg>
);

const CATEGORIES = [
  "top",
  "business",
  "technology",
  "sports",
  "science",
  "health",
  "politics",
  "entertainment",
  "world",
  "environment",
  "education",
  "food",
  "crime",
  "domestic",
  "tourism",
  "other"
];

const COUNTRIES = [
  { code: "pk", name: "Pakistan" },
  { code: "us", name: "United States" },
  { code: "in", name: "India" },
  { code: "gb", name: "United Kingdom" },
  { code: "ca", name: "Canada" },
  { code: "sa", name: "Saudi Arabia" },
  { code: "ae", name: "United Arab Emirates" },
  { code: "au", name: "Australia" },
  { code: "de", name: "Germany" },
  { code: "fr", name: "France" },
  { code: "cn", name: "China" },
  { code: "ru", name: "Russia" },
  { code: "jp", name: "Japan" },
  { code: "br", name: "Brazil" },
  { code: "za", name: "South Africa" },
  { code: "tr", name: "Turkey" },
  { code: "eg", name: "Egypt" },
  { code: "sg", name: "Singapore" },
  { code: "bd", name: "Bangladesh" },
  { code: "af", name: "Afghanistan" },
  { code: "lk", name: "Sri Lanka" },
  { code: "np", name: "Nepal" },
  { code: "my", name: "Malaysia" },
  { code: "id", name: "Indonesia" },
  { code: "th", name: "Thailand" },
  { code: "ph", name: "Philippines" },
  { code: "nz", name: "New Zealand" },
  { code: "mx", name: "Mexico" },
  { code: "es", name: "Spain" },
  { code: "it", name: "Italy" },
  { code: "nl", name: "Netherlands" },
  { code: "se", name: "Sweden" },
  { code: "ch", name: "Switzerland" },
  { code: "kr", name: "South Korea" },
  { code: "hk", name: "Hong Kong" },
  { code: "kw", name: "Kuwait" },
  { code: "qa", name: "Qatar" },
  { code: "om", name: "Oman" },
  { code: "bh", name: "Bahrain" },
  { code: "jo", name: "Jordan" },
  { code: "lb", name: "Lebanon" },
  { code: "ir", name: "Iran" },
  { code: "iq", name: "Iraq" }
];

// Fallback images based on categories
const FALLBACK_IMAGES = {
  general: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80",
  technology: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
  sports: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
  business: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
  science: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80",
  entertainment: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=800&q=80",
  politics: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=80",
  health: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80"
};

function App() {
  const [newsData, setNewsData] = useState([]);
  const [topic, setTopic] = useState("top");
  const [searchQuery, setSearchQuery] = useState("");
  const [country, setCountry] = useState("pk"); // Default to lowercase pk
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true; // Default to dark mode for premium look
  });
  
  // Dynamic list of countries loaded from REST Countries API
  const [countriesList, setCountriesList] = useState(() => 
    [...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name))
  );

  // Bookmarks state
  const [bookmarks, setBookmarks] = useState(() => {
    const savedBookmarks = localStorage.getItem("bookmarks");
    return savedBookmarks ? JSON.parse(savedBookmarks) : [];
  });
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Close custom dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".custom-dropdown-container")) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch all countries in the world dynamically
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get("https://restcountries.com/v3.1/all?fields=name,cca2");
        if (response.data && Array.isArray(response.data)) {
          const list = response.data.map(c => ({
            code: c.cca2.toLowerCase(),
            name: c.name.common
          }));
          // Sort alphabetically by name
          list.sort((a, b) => a.name.localeCompare(b.name));
          setCountriesList(list);
        }
      } catch (err) {
        console.error("Error fetching country list:", err);
      }
    };
    fetchCountries();
  }, []);

  // Sync dark mode class
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  // Sync bookmarks to localStorage
  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Pagination states
  const [nextPageToken, setNextPageToken] = useState(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Fetch news data (Page 1)
  const getNews = useCallback(async (q, countryCode) => {
    if (showBookmarksOnly) return;
    setIsLoading(true);
    const apiKey = "pub_63402bc9b48374c526c2776154628dedaf4e7";
    const baseUrl = `https://newsdata.io/api/1/news`;

    try {
      // Build query string
      let url = `${baseUrl}?apiKey=${apiKey}&country=${countryCode}&language=en`;
      
      if (q) {
        if (CATEGORIES.includes(q.toLowerCase())) {
          url += `&category=${encodeURIComponent(q.toLowerCase())}`;
        } else {
          url += `&q=${encodeURIComponent(q)}`;
        }
      }

      const response = await axios.get(url);
      if (response.data && response.data.results) {
        setNewsData(response.data.results);
        setNextPageToken(response.data.nextPage || null);
      } else {
        setNewsData([]);
        setNextPageToken(null);
      }
    } catch (error) {
      console.error("Error fetching news:", error);
      setNewsData([]);
      setNextPageToken(null);
    } finally {
      setIsLoading(false);
    }
  }, [showBookmarksOnly]);

  // Load more news (append nextPage results)
  const loadMoreNews = async () => {
    if (!nextPageToken || isLoadingMore) return;
    setIsLoadingMore(true);
    const apiKey = "pub_63402bc9b48374c526c2776154628dedaf4e7";
    const baseUrl = `https://newsdata.io/api/1/news`;

    try {
      let url = `${baseUrl}?apiKey=${apiKey}&country=${country}&language=en&page=${nextPageToken}`;
      if (topic) {
        if (CATEGORIES.includes(topic.toLowerCase())) {
          url += `&category=${encodeURIComponent(topic.toLowerCase())}`;
        } else {
          url += `&q=${encodeURIComponent(topic)}`;
        }
      }

      const response = await axios.get(url);
      if (response.data && response.data.results) {
        setNewsData(prev => [...prev, ...response.data.results]);
        setNextPageToken(response.data.nextPage || null);
      }
    } catch (error) {
      console.error("Error loading more news:", error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleWheel = (e) => {
    const container = e.currentTarget;
    container.scrollLeft += e.deltaY;
  };

  // Re-fetch news when filters change
  useEffect(() => {
    getNews(topic, country);
  }, [topic, country, getNews]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowBookmarksOnly(false);
      setTopic(searchQuery.trim());
    }
  };

  const handleCategorySelect = (category) => {
    setShowBookmarksOnly(false);
    setSearchQuery("");
    setTopic(category);
  };

  const toggleBookmark = (article) => {
    const isBookmarked = bookmarks.some(b => b.article_id === article.article_id || b.title === article.title);
    if (isBookmarked) {
      setBookmarks(bookmarks.filter(b => b.article_id !== article.article_id && b.title !== article.title));
    } else {
      setBookmarks([...bookmarks, article]);
    }
  };

  const isArticleBookmarked = (article) => {
    return bookmarks.some(b => b.article_id === article.article_id || b.title === article.title);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "Recent";
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    } catch (e) {
      return "Recent";
    }
  };

  const activeNewsList = showBookmarksOnly ? bookmarks : newsData;

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <header className="dashboard-header">
        <div className="brand-section">
          <div className="brand-logo">
            <NewspaperIcon size={26} />
          </div>
          <div>
            <h1 className="brand-title">PulseNews</h1>
          </div>
        </div>

        <div className="actions-section">
          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="search-wrapper">
            <SearchIcon size={18} className="search-icon-inside" />
            <input
              type="text"
              placeholder="Search news..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {/* Custom Country Dropdown */}
          <div className="custom-dropdown-container">
            <button 
              type="button" 
              className="country-select-btn" 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <div className="d-flex align-items-center gap-2">
                <img 
                  src={`https://flagcdn.com/w20/${country.toLowerCase()}.png`} 
                  alt="" 
                  className="selected-flag"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                  }}
                />
                <span>{countriesList.find(c => c.code.toLowerCase() === country.toLowerCase())?.name || "Select Country"}</span>
              </div>
              <span style={{ fontSize: '10px', marginLeft: '8px' }}>▼</span>
            </button>
            
            {isDropdownOpen && (
              <div className="custom-dropdown-menu">
                {countriesList.map((c) => (
                  <button 
                    type="button"
                    key={c.code} 
                    className={`custom-dropdown-item ${country.toLowerCase() === c.code.toLowerCase() ? "active" : ""}`}
                    onClick={() => {
                      setCountry(c.code.toLowerCase());
                      setIsDropdownOpen(false);
                      setShowBookmarksOnly(false);
                    }}
                  >
                    <img 
                      src={`https://flagcdn.com/w20/${c.code.toLowerCase()}.png`} 
                      alt="" 
                      className="item-flag"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                      }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Bookmarks Toggle button */}
          <button
            className={`btn-icon-action ${showBookmarksOnly ? "active" : ""}`}
            onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
            title="Saved Bookmarks"
          >
            <BookmarkIcon size={20} fill={showBookmarksOnly ? "#fff" : "none"} />
          </button>

          {/* Theme Toggle button */}
          <button
            className="btn-icon-action"
            onClick={() => setIsDarkMode(!isDarkMode)}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? <SunIcon size={20} /> : <MoonIcon size={20} />}
          </button>
        </div>
      </header>

      {/* Categories Bar */}
      {!showBookmarksOnly && (
        <div className="categories-container" onWheel={handleWheel}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`category-pill ${topic.toLowerCase() === cat ? "active" : ""}`}
              onClick={() => handleCategorySelect(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      )}

      {/* Bookmarks Header indicator */}
      {showBookmarksOnly && (
        <div className="d-flex align-items-center mb-4">
          <BookmarkIcon className="text-primary me-2" size={24} fill="currentColor" />
          <h2 className="fs-4 mb-0 fw-bold">Your Bookmarked Articles ({bookmarks.length})</h2>
        </div>
      )}

      {/* News Grid */}
      {isLoading && !showBookmarksOnly ? (
        <div className="news-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-image"></div>
              <div className="skeleton-content">
                <div className="skeleton-text title"></div>
                <div className="skeleton-text subtitle"></div>
                <div className="skeleton-text paragraph"></div>
                <div className="skeleton-text paragraph"></div>
                <div className="skeleton-text paragraph-short"></div>
              </div>
            </div>
          ))}
        </div>
      ) : activeNewsList.length > 0 ? (
        <>
          <div className="news-grid">
          {activeNewsList.map((article, index) => {
            const fallbackImg = FALLBACK_IMAGES[topic.toLowerCase()] || FALLBACK_IMAGES.general;
            const articleImg = article.image_url || fallbackImg;
            
            return (
              <article key={article.article_id || index} className="news-card">
                <div className="card-image-wrapper">
                  <img
                    src={articleImg}
                    alt={article.title}
                    className="card-img-top"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImg;
                    }}
                  />
                  {article.category && (
                    <span className="card-badge">
                      {Array.isArray(article.category) ? article.category[0] : article.category}
                    </span>
                  )}
                  <button
                    className="card-bookmark-btn"
                    onClick={() => toggleBookmark(article)}
                    title={isArticleBookmarked(article) ? "Remove Bookmark" : "Save Bookmark"}
                  >
                    <BookmarkIcon 
                      size={16} 
                      fill={isArticleBookmarked(article) ? "currentColor" : "none"} 
                    />
                  </button>
                </div>

                <div className="card-content">
                  <div className="card-meta-info">
                    <span className="d-flex align-items-center gap-1">
                      <CalendarIcon size={12} />
                      {formatDate(article.pubDate)}
                    </span>
                    {article.creator && (
                      <span className="text-truncate" style={{ maxWidth: '120px' }}>
                        By {Array.isArray(article.creator) ? article.creator[0] : article.creator}
                      </span>
                    )}
                  </div>

                  <h3 className="news-card-title">{article.title}</h3>
                  
                  <p className="news-card-desc">
                    {article.description || "Click the source link below to read the full coverage of this news article."}
                  </p>

                  <div className="card-footer-custom">
                    <span className="text-truncate fw-semibold text-muted" style={{ fontSize: '12px', maxWidth: '120px' }}>
                      {article.source_id || "Global News"}
                    </span>
                    <a
                      href={article.link || article.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="source-link"
                    >
                      Read Full <ExternalLinkIcon size={13} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {nextPageToken && !showBookmarksOnly && (
          <div className="load-more-container">
            <button 
              className="btn-load-more" 
              onClick={loadMoreNews}
              disabled={isLoadingMore}
            >
              {isLoadingMore ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Loading...
                </>
              ) : "Load More News"}
            </button>
          </div>
        )}
      </>
      ) : (
        <div className="empty-state">
          <AlertTriangleIcon size={48} className="empty-state-icon" />
          <h3 className="empty-state-title">No Articles Found</h3>
          <p className="empty-state-desc">
            {showBookmarksOnly 
              ? "You haven't bookmarked any articles yet. Discover interesting news and click the bookmark icon to save them."
              : "We couldn't find any news articles matching your current topic or country filters. Try selecting a different category or searching for another keyword."
            }
          </p>
          {showBookmarksOnly && (
            <button 
              className="btn btn-primary btn-sm px-4 py-2 rounded-pill fw-semibold"
              onClick={() => setShowBookmarksOnly(false)}
            >
              Browse Latest News
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default App;