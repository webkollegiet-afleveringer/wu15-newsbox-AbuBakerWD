const API_KEY = import.meta.env.VITE_NYT_API_KEY;

const topStoriesUrl = (section) =>
  `https://api.nytimes.com/svc/topstories/v2/${section}.json?api-key=${API_KEY}`;

const mostPopularUrl = (timeframe = 1) =>
  `https://api.nytimes.com/svc/mostpopular/v2/viewed/${timeframe}.json?api-key=${API_KEY}`;

const normalizeTopStory = (item) => ({
  title: item.title || "",
  abstract: item.abstract || item.byline || "",
  url: item.url,
  urlToImage: item.multimedia?.[0]?.url,
  multimedia: item.multimedia,
});

const normalizeMostPopular = (item) => ({
  title: item.title || "",
  abstract: item.abstract || item.byline || "",
  url: item.url,
  urlToImage:
    item.media?.[0]?.["media-metadata"]?.slice(-1)[0]?.url ||
    item.media?.[0]?.["media-metadata"]?.[0]?.url,
  media: item.media,
});

export const fetchTopStories = async (category = "home") => {
  try {
    let endpoint;
    let normalizer;

    if (category === "health") {
      endpoint = topStoriesUrl("health");
      normalizer = normalizeTopStory;
    } else if (category === "sports") {
      endpoint = mostPopularUrl(1);
      normalizer = normalizeMostPopular;
    } else if (category === "travel") {
      endpoint = mostPopularUrl(1);
      normalizer = normalizeMostPopular;
    } else {
      endpoint = mostPopularUrl(1);
      normalizer = normalizeMostPopular;
    }

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`NYT API returned status ${response.status}`);
    }

    const data = await response.json();
    const results = data.results || [];

    return results.map(normalizer);
  } catch (error) {
    console.error("NYT API error:", error);
    return [];
  }
};

export const fetchMostPopular = async (timeframe = 7) => {
  try {
    const endpoint = mostPopularUrl(timeframe);
    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`NYT API returned status ${response.status}`);
    }

    const data = await response.json();
    const results = data.results || [];

    return results.map(normalizeMostPopular);
  } catch (error) {
    console.error("NYT API error:", error);
    return [];
  }
};
