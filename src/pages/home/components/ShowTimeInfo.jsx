import { useQuery } from "@tanstack/react-query";
import { Space, Tabs, Tag } from "antd";
import {
  fetchClusterTheater,
  fetchMovieShowTimeTheater,
} from "../../../apis/theater.api";
import { useState } from "react";
import { NavLink } from "react-router";
import { truncateText } from "../../../utils/formatText";
import moment from "moment/moment";

const { TabPane } = Tabs;

export default function ShowTimeInfo() {
  const [maHeThongRap, setMaHeThongRap] = useState("");
  // const { data } = useQuery({
  //   queryKey: ["clusterTheater"],
  //   queryFn: async () => {
  //     const result = await fetchClusterTheater();
  //     return result.data.content;
  //   },
  // });

  const dataShowTime = useQuery({
    queryKey: ["movieShowtime", maHeThongRap],
    queryFn: async () => {
      const result = await fetchMovieShowTimeTheater();
      return result.data.content;
    },
    staleTime: 1000 * 60, // cache 1 phút
    refetchOnWindowFocus: false, // tránh refetch lại nếu không cần
  });

  return (
    <div className="container mt-4">
      <Tabs type="card" tabPosition="left" defaultActiveKey="1">
        {dataShowTime?.data?.map((systemRap, index) => {
          return (
            <TabPane
              tab={
                <div>
                  <img src={systemRap.logo} alt="" width={50} height={50} />
                </div>
              }
              key={index}
            >
              <Tabs
                type="card"
                defaultActiveKey="2
                        "
                tabPosition="left"
                style={{ height: "700px", overflowY: "scroll" }}
              >
                {systemRap.lstCumRap?.map((heThongRap, index) => {
                  return (
                    <TabPane
                      tab={
                        <div>
                          <div
                            className="d-flex flex-column justify-content-start align-items-start"
                            style={{
                              width: "258px",
                              height: "81px",
                            }}
                          >
                            <h6 className="text-success fw-normal mb-0">
                              {truncateText(heThongRap.tenCumRap, 30)}
                            </h6>
                            <p className="fw-lighter mb-0 text-dark">
                              {truncateText(heThongRap.diaChi, 35)}
                            </p>
                            <p
                              style={{ color: "rgb(251, 66, 38)" }}
                              className="tfw-light text-left mb-0"
                            >
                              [chi tiết]
                            </p>
                          </div>
                        </div>
                      }
                      key={index}
                    >
                      {heThongRap.danhSachPhim?.map((dsPhim, index) => {
                        return (
                          <div key={index}>
                            <div className="my-2">
                              <div style={{ display: "flex" }}>
                                <img
                                  style={{ objectFit: "contain" }}
                                  src={dsPhim.hinhAnh}
                                  alt={dsPhim.hinhAnh}
                                  width={100}
                                  height={150}
                                />
                                <div
                                  className="px-2 py-0"
                                  style={{ width: "55%" }}
                                >
                                  <span
                                    style={{
                                      margin: "0 14px 0 10px",
                                      backgroundColor: "rgb(251, 66, 38)",
                                      color: "white",
                                      padding: "5px",
                                      borderRadius: "5px",
                                    }}
                                  >
                                    C18
                                  </span>
                                  <h5
                                    style={{
                                      display: "inline-block",
                                    }}
                                  >
                                    {dsPhim.tenPhim}
                                  </h5>
                                  <div
                                    style={{
                                      marginLeft: "10px",
                                      display: "flex",
                                      flexWrap: "wrap",
                                    }}
                                    className="d-flex mt-2 mb-3"
                                  >
                                    {dsPhim.lstLichChieuTheoPhim
                                      .slice(0, 4)
                                      .map((xuatChieu, index) => {
                                        return (
                                          <Space className="mb-2" key={index}>
                                            <Tag
                                              color="default"
                                              className="mb-2"
                                            >
                                              <NavLink
                                                style={{
                                                  textDecoration: "none",
                                                }}
                                                to={`/booking/${xuatChieu.maLichChieu}`}
                                              >
                                                <div className="p-2 fs-6">
                                                  <span className="text-success">
                                                    {moment(
                                                      xuatChieu.ngayChieuGioChieu
                                                    ).format("DD/MM/YYYY")}
                                                  </span>
                                                  <span> ~ </span>
                                                  <span
                                                    style={{
                                                      fontSize: "17px",
                                                      color: "rgb(251, 66, 38)",
                                                    }}
                                                  >
                                                    {moment(
                                                      xuatChieu.ngayChieuGioChieu
                                                    ).format("HH:mm")}
                                                  </span>
                                                </div>
                                              </NavLink>
                                            </Tag>
                                          </Space>
                                        );
                                      })}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </TabPane>
                  );
                })}
              </Tabs>
            </TabPane>
          );
        })}
      </Tabs>
    </div>
  );
}
