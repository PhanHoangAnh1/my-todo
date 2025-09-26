import { useState } from "react";
import { Button, Input, List, Checkbox } from "antd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { user, todos, addTodo, toggleTodo, logout } = useAuth();
  const navigate = useNavigate();
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (task.trim() === "") return;
    addTodo(task);
    setTask("");
  };

  return (
    <div style={{ maxWidth: 500, margin: "30px auto" }}>
      <h2>Todo của {user.email}</h2>
      <Input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Nhập công việc..."
        onPressEnter={handleAdd}
      />
      <Button onClick={handleAdd} type="primary" style={{ marginTop: 10 }}>Thêm</Button>
      <List
        style={{ marginTop: 20 }}
        dataSource={todos[user.email] || []}
        renderItem={item => (
          <List.Item>
            <Checkbox checked={item.status} onChange={() => toggleTodo(item.id)}>
              {item.title} - <small>{item.createdAt}</small>
            </Checkbox>
          </List.Item>
        )}
      />
      <Button onClick={() => { logout(); navigate("/login"); }} danger>
        Đăng xuất
      </Button>
    </div>
  );
}
