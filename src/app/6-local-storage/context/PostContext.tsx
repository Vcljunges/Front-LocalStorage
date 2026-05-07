import { STORAGE_KEY_PANEL_POSITION_PREFIX } from "next/dist/next-devtools/dev-overlay/shared";
import { createContext, ReactNode, useEffect, useState } from "react";

type Post = {
  id: number;
  title: string;
  body: string;
};

type PostContextType = {
  posts: Post[];
  addPost: (title: string, body: string) => void;
  removePost: (id: number) => void;
  editPost: (id: number) => void;
  saveEdit: (id: number, title: string, body: string) => void;
  editId: number | null;
};

export const PostContext = createContext<PostContextType | null>(null);

// PARA SALVAR NO LOCAL
const STORAGE_KEY = "PostContext";

type Props = { children: ReactNode };

export const PostProvider = ({ children }: Props) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [editId, setEditId] = useState<number | null>(null);

  // CARREGA AS INFORMAÇÕES SALVAS
  useEffect(() => {
    const savedPosts = localStorage.getItem(STORAGE_KEY);
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }
  }, []);   //execute apenas uma vez

  // SALVA NO LOCAL
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]);
  
  const addPost = (title: string, body: string) => {
    setPosts((prev) => [...prev, { id: Date.now(), title, body }]);
  };

  const removePost = (id: number) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  const editPost = (id:number) => {
    setEditId(id);
  };

  const saveEdit = (id: number, title: string, body: string) => {
    setPosts((prev) =>
      prev.map((posts) => (posts.id === id ? { ...posts, title, body } : posts))
  );
  setEditId(null);
  };

  return (
    <PostContext.Provider value={{ posts, addPost, removePost, editPost, saveEdit, editId }}>
      {children}
    </PostContext.Provider>
  );
};
