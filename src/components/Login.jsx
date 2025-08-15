import React, { useState } from 'react';
import { Form, Input, Button, message, Typography } from 'antd';
import axios from 'axios';
import '@ant-design/v5-patch-for-react-19';
import { useNavigate } from 'react-router-dom';
import '../App.css'; // assuming you created app.css

const { Title } = Typography;

const Login = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  

  const onFinish = async (values) => {
    try {
      setLoading(true);
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email: values.email,
        password: values.password,
      });

      localStorage.setItem('token', res.data.token);
      message.success(res.data.message);
      form.resetFields(); 
      navigate('/dashboard'); // ✅ Correct spelling

    } catch (err) {
      message.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <Title level={2} className="auth-title">
        🐾 Login to Animal World
      </Title>
      <p className="auth-subtext">🐾Explore the magical world of animals like dogs, cats, tigers, and more!🐾</p>

      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Please enter your email' },
            {
              type: 'email',
              message: 'Please enter a valid email address',
            },
          ]}
        >
          <Input placeholder="Enter your email" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true, message: 'Please enter your password' },
            {
              min: 6,
              message: 'Password must be at least 6 characters',
            },
          ]}
        >
          <Input.Password placeholder="Enter your password" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} className='auth-button' block>
            Login
          </Button>
          <Button type="primary" onClick={() => navigate('/forgot-password')} className='forgot-button'>
            Forgot Password?
          </Button>

        </Form.Item>
      </Form>
    </div>
  );
};

export default Login;
