import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function PostEdit({ posts, setPosts }) {
  const { id } = useParams();

  const navigate = useNavigate();

  const post = posts.find(item => item.id === Number(id));

  if (!post) {
    return <h2>게시글을 찾을 수 없습니다.</h2>;
  }

  const [title, setTitle] = useState(post.title);

  const [content, setContent] = useState(post.content);

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 모두 입력하세요.");
      return;
    }

    const updated = posts.map(item => (item.id === post.id ? { ...item, title, content } : item));

    setPosts(updated);

    navigate(`/posts/${post.id}`);
  }

  return (
    <section>
      <h2>글 수정</h2>

      <form onSubmit={handleSubmit}>
        <input value={title} onChange={e => setTitle(e.target.value)} />

        <br />

        <textarea rows="6" value={content} onChange={e => setContent(e.target.value)} />

        <br />

        <button type="submit">수정 완료</button>

        <br />
        <br />

        <button type="button" onClick={() => navigate("/posts")}>
          목록으로
        </button>
      </form>
    </section>
  );
}
