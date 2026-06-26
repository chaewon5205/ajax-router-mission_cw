import { useEffect, useState } from "react";

import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import PostNew from "./pages/PostNew";
import PostEdit from "./pages/PostEdit";
import NotFound from "./pages/NotFound";

function App() {
  const [posts, setPosts] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch("/data/blog.json")
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoaded(true);
      });
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Layout loaded={loaded} />}>
        <Route index element={<Home posts={posts} />} />

        <Route path="posts" element={<Posts posts={posts} />} />

        <Route path="posts/:id" element={<PostDetail posts={posts} setPosts={setPosts} />} />

        <Route path="posts/new" element={<PostNew posts={posts} setPosts={setPosts} />} />

        <Route path="posts/:id/edit" element={<PostEdit posts={posts} setPosts={setPosts} />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
