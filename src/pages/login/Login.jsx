import { Button, Form, Input, notification } from "antd";
import { LoginApi } from "../../apis/user.api";
import {
  saveAccessTokenLocalStorages,
  saveInforUserLocalStorages,
} from "../../utils/auth";
import styles from "./style.module.scss";
import { FaUserCircle } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";
import { AppContext } from "../../contexts/app.context";
import { Flip, toast } from "react-toastify";

export default function Login() {
  const { setIsAuthenticated } = useContext(AppContext);
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: (body) => LoginApi(body),
  });
  const onFinish = async (values) => {
    const { taiKhoan, matKhau } = values;
    const data = {
      taiKhoan,
      matKhau,
    };

    loginMutation.mutateAsync(data, {
      onSuccess: (data) => {
        saveInforUserLocalStorages(data.data.content);
        saveAccessTokenLocalStorages(data.data.content.accessToken);
        toast.success("Đăng nhập thành công", {
          position: "top-right",
          autoClose: 1500,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Flip,
        });
        // setIsAuthenticated(true);
        navigate("/");
      },
      onError: (errors) => {
        toast.error(errors.response.data.content, {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Flip,
        });
      },
    });
  };

  return (
    <div className={styles.login_bg}>
      <div className={styles.form_layout}>
        <Form
          name="basic"
          // labelCol={{ span: 6 }}
          wrapperCol={{ span: 19 }}
          style={{ maxWidth: 600 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          autoComplete="off"
          size="large"
        >
          <p className="text-center mb-0">
            <FaUserCircle style={{ color: "rgb(251, 66, 38)" }} size={40} />
          </p>

          <h5 className="text-center">Đăng nhập</h5>
          <Form.Item
            label="Tài khoản"
            name="taiKhoan"
            rules={[{ required: true, message: "Please input your username!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="matKhau"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password />
          </Form.Item>

          <Button htmlType="submit">Đăng nhập</Button>

          <NavLink to="/register">Bạn chưa có tài khoản? Đăng ký</NavLink>
        </Form>
      </div>
    </div>
  );
}
