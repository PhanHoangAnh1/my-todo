import { useState } from "react";
import { Form, Input, Button, message } from "antd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const onFinish = ({ email, password }) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    if (!emailRegex.test(email)) {
      return message.error("Email không hợp lệ");
    }
    if (!passRegex.test(password)) {
      return message.error("Mật khẩu phải >=6 ký tự, có chữ và số");
    }
    if (register(email, password)) {
      message.success("Đăng ký thành công!");
      navigate("/home");
    } else {
      message.error("Email đã tồn tại!");
    }
  };

  return (
    <Form onFinish={onFinish} style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Đăng ký</h2>
      <Form.Item name="email" rules={[{ required: true, message: "Nhập email!" }]}>
        <Input placeholder="Email" />
      </Form.Item>
      <Form.Item name="password" rules={[{ required: true, message: "Nhập mật khẩu!" }]}>
        <Input.Password placeholder="Mật khẩu" />
      </Form.Item>
      <Button type="primary" htmlType="submit" block>Đăng ký</Button>
    </Form>
  );
}
