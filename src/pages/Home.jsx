import React from "react";
import { Link } from "react-router-dom";
import { useVideos } from "../context/VideoContext";

function VideoCard({ video }) {
  const id = video.id?.videoId || video.id; 
  const snippet = video.snippet;
  const stats = video.statistics || {};

  return (
    <Link to={`/video/${id}`} className="block">
      <div className="p-2 bg-white rounded shadow-sm hover:shadow-md">
        <img
          src={snippet.thumbnails.medium.url}
          alt={snippet.title}
          className="w-full rounded"
        />
        <h3 className="mt-2 font-semibold text-sm line-clamp-2">{snippet.title}</h3>
        <div className="text-xs text-gray-500 mt-1">
          <span>{snippet.publishedAt?.slice(0,10)}</span> • <span>{stats.viewCount || "-" } views</span>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const { videos, loading } = useVideos();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Trending</h2>
      {loading ? (
        <div>Loading videos...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      )}
    </div>
  );
}
