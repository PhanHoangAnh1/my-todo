
import { Form, Input, Button, message } from "antd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const onFinish = ({ email, password }) => {
    if (login(email, password)) {
      message.success("Đăng nhập thành công!");
      navigate("/home");
    } else {
      message.error("Sai email hoặc mật khẩu!");
    }
  };

  return (
    <Form onFinish={onFinish} style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Đăng nhập</h2>
      <Form.Item name="email" rules={[{ required: true, message: "Nhập email!" }]}>
        <Input placeholder="Email" />
      </Form.Item>
      <Form.Item name="password" rules={[{ required: true, message: "Nhập mật khẩu!" }]}>
        <Input.Password placeholder="Mật khẩu" />
      </Form.Item>
      <Button type="primary" htmlType="submit" block>Đăng nhập</Button>
    </Form>
  );
}
