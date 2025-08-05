import { fetchMovieBanners } from "../../../apis/movie.apis";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export const Carousel = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["movieBanners"],
    queryFn: async () => {
      const res = await fetchMovieBanners();
      return res.data.content;
    },
    staleTime: 1000 * 60, // cache 1 phút
    refetchOnWindowFocus: false, // tránh refetch lại nếu không cần
    placeholderData: keepPreviousData,
  });

  if (isLoading) return <div>Loading...</div>;
  return (
    <>
      <div
        id="carouselExampleFade"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          {data &&
            data.map((item, index) => {
              return (
                <div
                  key={item.maPhim}
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                >
                  <img
                    src={item.hinhAnh}
                    className="d-block w-100 h-500"
                    alt="..."
                    style={{ maxHeight: "500px", objectFit: "cover" }}
                  />
                </div>
              );
            })}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </>
  );
};
