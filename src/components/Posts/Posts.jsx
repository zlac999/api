import useFetch from "./hooks/useFetch";
import { Link } from "react-router";

function Posts() {
  const {
    data: posts,
    isLoading,
    isError,
  } = useFetch("https://jsonplaceholder.typicode.com/posts");

  if (isLoading) {
    return <p>Ucitavam postove...</p>;
  }

  if (isError) {
    return <p>Upsss, dogodila se pogreska....</p>;
  }

  return (
    <>
      {posts.map((post) => (
        <>
          <Link to={`/posts/${post.id}`} key={post.id}>
            {post.title}
          </Link>
          <br />
          <br />
        </>
      ))}
    </>
  );
}

export default Posts;
