import { axiosConfig } from "../configs/axios.config";

export const LoginApi = async (body) => {
  return await axiosConfig({
    url: "/QuanLyNguoiDung/DangNhap",
    method: "POST",
    data: body,
  });
};

export const getInfoUser = async () => {
  return await axiosConfig({
    url: "/QuanLyNguoiDung/ThongTinTaiKhoan",
    method: "POST",
  });
};
