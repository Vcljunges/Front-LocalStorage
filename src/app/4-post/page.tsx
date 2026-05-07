"use client";

import { PostList } from "./components/PostList";
import { Footer } from "./components/Footer";
import { PostProvider } from "./context/PostContext";
import { Header } from "./components/Header";

export default function Page() {
  return (
    <PostProvider>
       <div className="bg-black m-20">
      <Header />
      <PostList />
      <Footer />
      </div>
    </PostProvider>
  );
}