import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PostNew({ posts, setPosts }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 모두 입력하세요.");
      return;
    }

    const newPost = {
      id: Date.now(),
      title,
      content,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setPosts([...posts, newPost]);

    navigate("/posts");
  }

  return (
    <section>
      <h2>글 작성</h2>

      <form onSubmit={handleSubmit}>
        <p>
          제목
          <br />
          <input value={title} onChange={e => setTitle(e.target.value)} />
        </p>

        <p>
          내용
          <br />
          <textarea rows="6" value={content} onChange={e => setContent(e.target.value)} />
        </p>

        <button type="submit">등록</button>
      </form>
    </section>
  );
}
