import axios from "axios";
const YT_KEY = import.meta.env.VITE_YT_API_KEY;

export const getVideoById = async (id) => {
  const resp = await axios.get("https://www.googleapis.com/youtube/v3/videos", {
    params: { part: "snippet,statistics,contentDetails", id, key: YT_KEY },
  });
  return resp.data.items[0];
};
