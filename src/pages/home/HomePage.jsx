import { Carousel } from "./components/Carousel";
import { MovieList } from "./components/MovieList";
import ShowTimeInfo from "./components/ShowTimeInfo";

export const HomePage = () => {
  // const movieList = useLoaderData();
  // console.log({ movieList: movieList });
  return (
    <div className="">
      <Carousel />
      <MovieList />
      <ShowTimeInfo />
    </div>
  );
};
