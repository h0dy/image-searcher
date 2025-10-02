import axios from "axios";
import type { Images } from "../types/unsplashImages";

const url = `https://api.unsplash.com/search/photos/?client_id=${
  import.meta.env.VITE_UNSPLASH_ACCESS_KEY
}`;

export const getImages = async (searchQuery: string): Promise<Images> => {
  const res = await axios.get(`${url}&query=${searchQuery}`);
  console.log(res.data);
  return res.data;
};
