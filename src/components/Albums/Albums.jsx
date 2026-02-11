import useFetch from "../Posts/hooks/useFetch";
import { Link } from "react-router";

function Albums() {
  const {
    data: albums,
    isLoading,
    isError,
  } = useFetch("https://jsonplaceholder.typicode.com/albums");

  if (isLoading) return <p>Učitavam albume...</p>;
  if (isError) return <p>Dogodila se greška...</p>;

  return (
    <>
      {albums.map((album) => (
        <div key={album.id}>
          <Link to={`/albums/${album.id}`}>{album.title}</Link>
          <br />
          <br />
        </div>
      ))}
    </>
  );
}

export default Albums;
