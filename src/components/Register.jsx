// src/components/Register.jsx

import React, { useState } from 'react';
import { Form, Input, Button, message ,Typography } from 'antd';
import '@ant-design/v5-patch-for-react-19';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); 

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', values);
      message.success(res.data.message);
      form.resetFields();
       navigate('/');  
    } catch (error) {
      message.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const validatePassword = (_, value) => {
    const strongPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!value || strongPassword.test(value)) {
      return Promise.resolve();
    }
    return Promise.reject(
      new Error('Password must be 8+ chars, include 1 number, 1 uppercase, and 1 special char.')
    );
  };

  return (
    <div className="register-container">
      <h2>🐾Register to Animal World 🐾</h2>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        style={{ maxWidth: 400, margin: 'auto' }}
      >
        <Form.Item
          label="Username"
          name="username"
          rules={[
            { required: true, message: 'Please input your username!' },
            { min: 3, message: 'Username must be at least 3 characters.' },
          ]}
        >
          <Input placeholder="Unique username" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Please input your email!' },
            { type: 'email', message: 'Enter a valid email like example@gmail.com' },
          ]}
        >
          <Input placeholder="Email" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[
            { required: true },
            { validator: validatePassword },
          ]}
        >
          <Input.Password placeholder="Password" />
        </Form.Item>

        <Form.Item
          label="Confirm Password"
          name="confirmPassword"
          dependencies={['password']}
          rules={[
            { required: true, message: 'Please confirm your password!' },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue('password') === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error('Passwords do not match!'));
              },
            }),
          ]}
        >
          <Input.Password placeholder="Confirm Password" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} className='register-button' block>
            Register
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Register;
