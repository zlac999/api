import { useParams } from "react-router-dom";
import usePost from "../Posts/hooks/usePost";

function PostDetails() {
  const { id } = useParams();
  const { data, isLoading, isError } = usePost(
    "https://jsonplaceholder.typicode.com/posts/3",
  );

  if (isLoading) {
    return <p>Ucitava se...</p>;
  }
  if (isError) {
    return <p>Dogodila se greska...</p>;
  }
  return (
    <>
      <p>Title: {data.title}</p>
      <p>Text: {data.body}</p>
    </>
  );
}
export default PostDetails;
