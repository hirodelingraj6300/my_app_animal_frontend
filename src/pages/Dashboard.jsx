import React from 'react';
import { Card, Row, Col, Button } from 'antd';
import '@ant-design/v5-patch-for-react-19';
import { useNavigate } from 'react-router-dom';

const animals = [
  { name: 'Dog', img: 'https://placedog.net/400/300' },
  { name: 'Cat', img: 'https://placekitten.com/400/300' },
  { name: 'Rabbit', img: 'https://images.unsplash.com/photo-1556520935-43ccef1e1f78?auto=format&fit=crop&w=400&q=60' },
  { name: 'Lion', img: 'https://source.unsplash.com/400x300/?lion' },
  { name: 'Tiger', img: 'https://source.unsplash.com/400x300/?tiger' },
  { name: 'Peacock', img: 'https://source.unsplash.com/400x300/?peacock' },
  { name: 'Dog', img: 'https://placedog.net/400/300' },
  { name: 'Cat', img: 'https://placekitten.com/400/300' },
  { name: 'Rabbit', img: 'https://images.unsplash.com/photo-1556520935-43ccef1e1f78?auto=format&fit=crop&w=400&q=60' },
  { name: 'Lion', img: 'https://source.unsplash.com/400x300/?lion' },
  { name: 'Tiger', img: 'https://source.unsplash.com/400x300/?tiger' },
  { name: 'Peacock', img: 'https://source.unsplash.com/400x300/?peacock' },
  { name: 'Dog', img: 'https://placedog.net/400/300' },
  { name: 'Cat', img: 'https://placekitten.com/400/300' },
  { name: 'Rabbit', img: 'https://images.unsplash.com/photo-1556520935-43ccef1e1f78?auto=format&fit=crop&w=400&q=60' },
  { name: 'Lion', img: 'https://source.unsplash.com/400x300/?lion' },
  { name: 'Tiger', img: 'https://source.unsplash.com/400x300/?tiger' },
  { name: 'Peacock', img: 'https://source.unsplash.com/400x300/?peacock' },
  { name: 'Dog', img: 'https://placedog.net/400/300' },
  { name: 'Cat', img: 'https://placekitten.com/400/300' },
  { name: 'Rabbit', img: 'https://images.unsplash.com/photo-1556520935-43ccef1e1f78?auto=format&fit=crop&w=400&q=60' },
  { name: 'Lion', img: 'https://source.unsplash.com/400x300/?lion' },
  { name: 'Tiger', img: 'https://source.unsplash.com/400x300/?tiger' },
  { name: 'Peacock', img: 'https://source.unsplash.com/400x300/?peacock' }
];

const Dashboard = () => {
  const navigate = useNavigate();
  // ✅ Add console log here:
    console.log("Dashboard Loaded!");

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div style={{ padding: '30px' }}>
      <h1 style={{ textAlign: 'center' }}>🐾Welcome to Animal Dashboard🐾</h1>
      <Button type="primary" onClick={handleLogout} style={{ marginBottom: 20 }}>Logout</Button>
      <Row gutter={[16, 16]}>
        {animals.map((animal, index) => (
          <Col xs={24} sm={12} md={8} lg={6} key={index}>
            <Card
              hoverable
              cover={<img alt={animal.name} src={animal.img} style={{ height: 200, objectFit: 'cover' }} />}
            >
              <Card.Meta title={animal.name} />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Dashboard;
