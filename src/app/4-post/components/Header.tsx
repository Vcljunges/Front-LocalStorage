"use client";

import { useContext, useEffect, useState } from "react";
import { PostContext } from "../context/PostContext";

export const Header = () => {
  const postContext = useContext(PostContext);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (postContext?.editId !== null) {
      const post = postContext?.posts.find((p) => p.id === postContext.editId);
      if (post) {
        setTitle(post.title);
        setBody(post.body);
      }
    } else {
      setTitle("");
      setBody("");
    }
  }, [postContext?.editId]);

  const handleAdicionar = () => {
    if (!title.trim() && !body.trim()) return;

    if (postContext?.editId !== null && postContext?.editId !== undefined) {
      postContext.saveEdit(postContext.editId, title, body);
    } else {
      postContext?.addPost(title, body);
    }

    setTitle("");
    setBody("");
  };

    const isEdit =
      postContext?.editId !== null && postContext?.editId !== undefined;

    return (
      <div>
        <h1 className="text-4xl font-bold my-4 text-white m-10">
          Título da página
        </h1>

        <div className="flex flex-col gap-3 border border- border-gray-400 p-3 my-4">
          <input
            type="text"
            placeholder="Digite um título"
            className="border border-gray-300 p-2 bg-gray-100 text-xl rounded-md text-black"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Digite o conteúdo"
            className="h-24 border border-gray-300 p-2 text-xl bg-gray-100 rounded-md text-black"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          ></textarea>

          <button
            onClick={handleAdicionar}
            className="bg-blue-500 hover:bg-blue-400 p-3 text-white rounded-md"
          >
            {isEdit ? "Salvar alterações" : "Adicionar"}
          </button>
        </div>
      </div>
    );
  };
