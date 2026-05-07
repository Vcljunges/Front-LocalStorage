"use client";

import { useContext } from "react";
import { PostContext } from "../context/PostContext";

export const PostList = () => {
  const postContext = useContext(PostContext);

  if (!postContext?.posts.length) {
    return <p className="text-gray-400 mt-4">Nenhum post adicionado ainda.</p>;
  }

  return (
    <div>
      {postContext.posts.map((item) => (
        <div key={item.id} className="p-3 border-b border-gray-500">
          <div className="text-xl font-bold mb-2 text-white">{item.title}</div>
          <div className="text-sm text-white">{item.body}</div>

          {/* REMOVER */}
          <button
            onClick={() => postContext.removePost(item.id)}
            className="mt-3 bg-black hover:bg-gray-800 text-white text-xs px-3 py-1 rounded-md "
          >
            &#123; Excluir &#125;
          </button>

          {/* EDITAR */}
          <button 
           onClick={() => postContext.editPost(item.id)}
           className="mt-3 bg-black hover:bg-gray-800 text-white text-xs px-3 py-1 rounded-md"
          >
            &#123; Editar &#125;
          </button>
        </div>
      ))}
    </div>
  );
};
