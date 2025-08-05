import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchMovieList } from "../../../apis/movie.apis";
import { fetchMovieShowtime } from "../../../apis/theater.api";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import SearchIcon from "@mui/icons-material/Search";
import { Grid, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import { Card } from "antd";
import { useDebounce } from "../../../hooks/useDebounce";
import { truncateText } from "../../../utils/formatText";

export const MovieList = () => {
  const [searchValue, setSearchValue] = useState("");
  const debouncedSearch = useDebounce(searchValue, 500);
  const [selectedMovieId, setSelectedMovieId] = useState("");
  const { data: dataMovie } = useQuery({
    queryKey: ["movieList", debouncedSearch],
    queryFn: async () => {
      const result = await fetchMovieList(debouncedSearch);
      return result.data.content;
    },
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60, // cache 1 phút
    refetchOnWindowFocus: false, // tránh refetch lại nếu không cần
  });

  // const dataShowTime = useQuery({
  //   queryKey: ["movieShowtime", selectedMovieId],
  //   queryFn: () => fetchMovieShowtime(selectedMovieId),
  //   enabled: !!selectedMovieId,
  // });

  return (
    <div className="container">
      {/* <div className="row">
        <div className="col-3">
          <select
            onChange={(e) => setSelectedMovieId(e.target.value)}
            className="form-select min-w-150 shadow"
          >
            {dataMovie?.data?.data.map((item) => {
              return (
                <option key={item.ma_phim} value={item.ma_phim}>
                  {item.ten_phim}
                </option>
              );
            })}
          </select>
        </div>
        <div className="col-3">
          <select
            onChange={(e) => console.log(e.target.e)}
            className="form-select min-w-150 shadow"
          >
            <option value="">-- Chọn rạp --</option>
            {dataShowTime?.data?.data.data.heThongRapChieu?.map((item) => {
              return (
                <option key={item.maHeThongRap}>{item.tenHeThongRap}</option>
              );
            })}
          </select>
        </div>
        <div className="col-3">
          <select className="form-select border border-2 border-warning min-w-200 shadow">
            <option>{dataShowTime?.data?.data.data.ngayKhoiChieu}</option>
          </select>
        </div>
        <div className="col-3">
          <button
            className="btn fw-semibold shadow text-white mx-3"
            style={{ backgroundColor: "#fb4226" }}
          >
            Mua vé ngay
          </button>
        </div>
      </div> */}
      <div className="d-flex justify-content-center align-items-center mt-5">
        <div style={{ position: "relative" }}>
          <input
            className="shadow p-3 mb-5 bg-body rounded  mt-5
        "
            style={{
              outline: "none",
              border: "none",
              width: "500px",
            }}
            type="text"
            onChange={(e) => {
              setSearchValue(e.target.value);
            }}
            placeholder="Tìm kiếm phim"
          />
          <SearchIcon
            style={{
              position: "absolute",
              bottom: 65,
              right: 15,
              color: "#fb4226",
            }}
          />
        </div>
      </div>
      <Swiper
        slidesPerView={3}
        grid={{
          rows: 2,
          fill: "row",
        }}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Grid, Pagination]}
        className="mySwiper"
      >
        {dataMovie &&
          dataMovie.map((item) => {
            return (
              <SwiperSlide>
                <Card
                  key={item.maPhim}
                  hoverable
                  style={{ width: " 90%", height: 500 }}
                  cover={
                    <img
                      style={{
                        objectFit: "contain",
                        height: 310,
                        width: "100%",
                      }}
                      alt="example"
                      src={item.hinhAnh}
                    />
                  }
                >
                  <h5>{item.tenPhim}</h5>
                  <p>{truncateText(item.moTa, 100)}</p>
                </Card>
              </SwiperSlide>
            );
          })}
      </Swiper>
    </div>
  );
};
