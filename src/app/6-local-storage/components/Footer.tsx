"use client";

import { useContext } from "react";
import { PostContext } from "../context/PostContext";

export const Footer = () => {
  const postContext = useContext(PostContext);

  return (
    <div className="mt-6 border-t border-gray-500 pt-4 text-sm text-gray-400">
      Total de posts: <span className="text-white font-bold">{postContext?.posts.length ?? 0}</span>
    </div>
    
  );
};
