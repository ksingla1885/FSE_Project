import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaShoppingBag, FaClock, FaBox, FaTruck, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import axios from 'axios';
import UserNavbar from '../../components/layout/UserNavbar';
import Footer from '../../components/layout/Footer';
import { AuthContext } from '../../context/AuthContext';
import Loader from '../../components/layout/Loader';
import Message from '../../components/layout/Message';

const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const ContentSection = styled.section`
  padding: 3rem 0;
  flex: 1;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: var(--text-primary);
`;

const OrdersGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const OrderCard = styled(motion.div)`
  background-color: white;
  border-radius: var(--border-radius);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  border: 1px solid var(--border-color);
`;

const OrderHeader = styled.div`
  padding: 1.5rem;
  background-color: var(--background-dark);
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--border-color);

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
`;

const OrderId = styled.div`
  font-weight: 700;
  color: var(--primary-color);
`;

const OrderDate = styled.div`
  color: var(--text-secondary);
  font-size: 0.9rem;
`;

const OrderStatus = styled.div`
  padding: 0.4rem 1rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: ${props => {
    switch(props.$status) {
      case 'Pending': return 'rgba(255, 143, 0, 0.1)';
      case 'Processing': return 'rgba(13, 71, 161, 0.1)';
      case 'Shipped': return 'rgba(13, 71, 161, 0.1)';
      case 'Delivered': return 'rgba(46, 125, 50, 0.1)';
      case 'Cancelled': return 'rgba(198, 40, 40, 0.1)';
      default: return 'rgba(0, 0, 0, 0.05)';
    }
  }};
  color: ${props => {
    switch(props.$status) {
      case 'Pending': return 'var(--warning-color)';
      case 'Processing': return 'var(--primary-color)';
      case 'Shipped': return 'var(--primary-color)';
      case 'Delivered': return 'var(--success-color)';
      case 'Cancelled': return 'var(--error-color)';
      default: return 'var(--text-secondary)';
    }
  }};
`;

const OrderBody = styled.div`
  padding: 1.5rem;
`;

const ItemsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const ItemImage = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const ItemInfo = styled.div`
  flex: 1;
`;

const ItemName = styled.div`
  font-weight: 600;
  margin-bottom: 0.25rem;
`;

const ItemMeta = styled.div`
  font-size: 0.85rem;
  color: var(--text-secondary);
`;

const OrderFooter = styled.div`
  padding: 1.5rem;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 576px) {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
`;

const TotalAmount = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  
  span {
    color: var(--text-secondary);
    font-weight: 400;
    margin-right: 0.5rem;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 5rem 0;

  svg {
    font-size: 4rem;
    color: var(--border-color);
    margin-bottom: 1.5rem;
  }

  h2 {
    margin-bottom: 1rem;
  }

  p {
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }
`;

const ShopButton = styled(Link)`
  display: inline-block;
  background-color: var(--primary-color);
  color: white;
  padding: 1rem 2.5rem;
  border-radius: var(--border-radius);
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background-color: var(--primary-dark);
    color: white;
    transform: translateY(-2px);
  }
`;

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { userInfo } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const config = {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        };
        const { data } = await axios.get('/api/orders/user/myorders', config);
        setOrders(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };

    if (userInfo) {
      fetchOrders();
    }
  }, [userInfo]);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Pending': return <FaClock />;
      case 'Processing': return <FaBox />;
      case 'Shipped': return <FaTruck />;
      case 'Delivered': return <FaCheckCircle />;
      case 'Cancelled': return <FaTimesCircle />;
      default: return <FaClock />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <PageContainer>
      <UserNavbar />
      <ContentSection>
        <Container>
          <Title>My Orders</Title>
          
          {loading ? (
            <Loader />
          ) : error ? (
            <Message variant="error">{error}</Message>
          ) : orders.length === 0 ? (
            <EmptyState>
              <FaShoppingBag />
              <h2>No orders yet</h2>
              <p>Looks like you haven't placed any orders. Start shopping today!</p>
              <ShopButton to="/categories">Start Shopping</ShopButton>
            </EmptyState>
          ) : (
            <OrdersGrid>
              {orders.map((order) => (
                <OrderCard
                  key={order._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <OrderHeader>
                    <div>
                      <OrderId>Order #{order._id.substring(0, 8).toUpperCase()}</OrderId>
                      <OrderDate>Placed on {formatDate(order.createdAt)}</OrderDate>
                    </div>
                    <OrderStatus $status={order.status}>
                      {getStatusIcon(order.status)} {order.status}
                    </OrderStatus>
                  </OrderHeader>
                  <OrderBody>
                    <ItemsList>
                      {order.orderItems.map((item, idx) => (
                        <Item key={idx}>
                          <ItemImage>
                            <img src={item.image} alt={item.name} />
                          </ItemImage>
                          <ItemInfo>
                            <ItemName>{item.name}</ItemName>
                            <ItemMeta>
                              Qty: {item.qty} | Size: {item.size} | Color: {item.color}
                            </ItemMeta>
                          </ItemInfo>
                          <div style={{ fontWeight: 600 }}>
                            ${(item.price * item.qty).toFixed(2)}
                          </div>
                        </Item>
                      ))}
                    </ItemsList>
                  </OrderBody>
                  <OrderFooter>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      Shipping to: {order.shippingAddress.city}, {order.shippingAddress.country}
                    </div>
                    <TotalAmount>
                      <span>Total:</span> ${(order.totalPrice || 0).toFixed(2)}
                    </TotalAmount>
                  </OrderFooter>
                </OrderCard>
              ))}
            </OrdersGrid>
          )}
        </Container>
      </ContentSection>
      <Footer />
    </PageContainer>
  );
};

export default MyOrders;
