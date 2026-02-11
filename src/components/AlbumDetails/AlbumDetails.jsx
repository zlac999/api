import useFetch from "../Posts/hooks/useFetch";
import { useParams, Link } from "react-router";
function AlbumDetails() {
  const { albumId } = useParams();

  const { data, isLoading, isError } = useFetch(
    `https://jsonplaceholder.typicode.com/albums/`,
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
      <p>User ID: {data.userId}</p>
    </>
  );
}

export default AlbumDetails;
