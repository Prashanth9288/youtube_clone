import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const VideoContext = createContext();

export const useVideos = () => useContext(VideoContext);

export const VideoProvider = ({ children }) => {
  const YT_KEY = import.meta.env.VITE_YT_API_KEY;
  const [videos, setVideos] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch most popular videos on load
  useEffect(() => {
    const fetchPopular = async () => {
      setLoading(true);
      try {
        const resp = await axios.get(
          "https://www.googleapis.com/youtube/v3/videos",
          {
            params: {
              part: "snippet,statistics,contentDetails",
              chart: "mostPopular",
              maxResults: 20,
              regionCode: "US",
              key: YT_KEY,
            },
          }
        );
        setVideos(resp.data.items);
      } catch (err) {
        console.error("YT fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPopular();
  }, [YT_KEY]);

  // fetch suggestions by search query (based on a title)
  const fetchSuggestions = async (query) => {
    if (!query) return;
    try {
      const resp = await axios.get(
        "https://www.googleapis.com/youtube/v3/search",
        {
          params: {
            part: "snippet",
            q: query,
            maxResults: 10,
            type: "video",
            key: YT_KEY,
          },
        }
      );
      setSuggestions(resp.data.items);
    } catch (err) {
      console.error("Suggestion fetch error", err);
    }
  };

  return (
    <VideoContext.Provider
      value={{
        videos,
        currentVideo,
        setCurrentVideo,
        suggestions,
        fetchSuggestions,
        loading,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
};
