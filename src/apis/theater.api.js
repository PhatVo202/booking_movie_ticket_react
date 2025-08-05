import { axiosConfig } from "../configs/axios.config";
import { MA_NHOM } from "../constants/init.constant";

export const fetchClusterTheater = async (maHeThongRap = "") => {
  return await axiosConfig({
    url: "/QuanLyRap/LayThongTinHeThongRap",
    method: "GET",
    params: {
      maNhom: MA_NHOM,
      ...(maHeThongRap && { maHeThongRap: maHeThongRap }),
    },
  });
};

export const fetchMovieShowTimeTheater = async (maHeThongRap) => {
  return await axiosConfig({
    url: "/QuanLyRap/LayThongTinLichChieuHeThongRap",
    method: "GET",
    params: {
      maNhom: MA_NHOM,
      ...(maHeThongRap && { maHeThongRap: maHeThongRap }),
    },
  });
};

export const fetchMovieShowtime = async (ma_phim) => {
  return await axiosConfig({
    url: "/QuanLyRap/LayThongTinLichChieuPhim",
    method: "GET",
    params: {
      ma_phim: ma_phim,
    },
  });
};
