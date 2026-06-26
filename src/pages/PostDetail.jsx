import { Link, useNavigate, useParams } from "react-router-dom";

export default function PostDetail({ posts, setPosts }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find(item => item.id === Number(id));

  if (!post) {
    return <h2>게시글을 찾을 수 없습니다.</h2>;
  }

  function handleDelete() {
    const result = window.confirm("삭제하시겠습니까?");

    if (!result) return;

    setPosts(posts.filter(item => item.id !== post.id));

    navigate("/posts");
  }

  return (
    <section>
      <h2>{post.title}</h2>

      <small>{post.createdAt}</small>

      <hr />

      <p>{post.content}</p>

      <br />

      <button onClick={() => navigate(`/posts/${post.id}/edit`)}>수정</button>

      <button onClick={handleDelete}>삭제</button>

      <br />
      <br />

      <Link to="/posts">목록으로</Link>
    </section>
  );
}
