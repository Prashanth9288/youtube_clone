import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useVideos } from "../context/VideoContext";
import axios from "axios";

export default function VideoDetail() {
  const { id } = useParams();
  const { setCurrentVideo, suggestions, fetchSuggestions } = useVideos();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const YT_KEY = import.meta.env.VITE_YT_API_KEY;

  useEffect(() => {
    const fetchVideo = async () => {
      setLoading(true);
      try {
        const resp = await axios.get("https://www.googleapis.com/youtube/v3/videos", {
          params: {
            part: "snippet,statistics",
            id,
            key: YT_KEY,
          },
        });
        const v = resp.data.items[0];
        setVideo(v);
        setCurrentVideo(v);
        // fetch suggestions by title
        fetchSuggestions(v.snippet.title);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [id]);

  if (loading || !video) return <div>Loading video...</div>;

  const { snippet, statistics } = video;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="aspect-video">
          <iframe
            title={snippet.title}
            src={`https://www.youtube.com/embed/${id}`}
            allowFullScreen
            className="w-full h-full"
          />
        </div>

        <h1 className="text-xl font-bold mt-3">{snippet.title}</h1>
        <div className="text-sm text-gray-600 mt-1">
          {statistics.viewCount} views • {new Date(snippet.publishedAt).toLocaleDateString()}
        </div>
        <p className="mt-3">{snippet.description}</p>
      </div>

      <aside className="space-y-3">
        <h3 className="font-semibold">Up next</h3>
        {suggestions.map((s) => {
          const vidId = s.id.videoId;
          return (
            <a key={vidId} href={`/video/${vidId}`} className="flex gap-3 items-start">
              <img src={s.snippet.thumbnails.default.url} alt={s.snippet.title} />
              <div>
                <h4 className="text-sm font-medium">{s.snippet.title}</h4>
                <p className="text-xs text-gray-500">{s.snippet.channelTitle}</p>
              </div>
            </a>
          );
        })}
      </aside>
    </div>
  );
}
