import { axiosConfig } from "../configs/axios.config";
import { MA_NHOM } from "../constants/init.constant";

export const fetchMovieBanners = async () => {
  return await axiosConfig({
    url: "/QuanLyPhim/LayDanhSachBanner",
    method: "GET",
  });
};

export const fetchMovieList = async (ten_phim = "") => {
  return await axiosConfig({
    url: "/QuanLyPhim/LayDanhSachPhim",
    method: "GET",
    params: {
      maNhom: MA_NHOM,
      ...(ten_phim && { tenPhim: ten_phim }),
    },
  });
};
