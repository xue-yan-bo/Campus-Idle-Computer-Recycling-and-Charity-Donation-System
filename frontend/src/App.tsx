import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Layout from './components/Layout';
import Home from './pages/Home';
import ComputerList from './pages/Computer/ComputerList';
import ComputerDetail from './pages/Computer/ComputerDetail';
import ComputerPublish from './pages/Computer/ComputerPublish';
import RecycleList from './pages/Recycle/RecycleList';
import DonationList from './pages/Donation/DonationList';
import Profile from './pages/User/Profile';
import PaymentPage from './pages/Payment/PaymentPage';
import OrderList from './pages/Payment/OrderList';
import OrderDetail from './pages/Payment/OrderDetail';
import RecyclerPage from './pages/Recycle/RecyclerPage';
import AdminAuditPage from './pages/Admin/AdminAuditPage';
import AdminRecyclePage from './pages/Admin/AdminRecyclePage';
import AdminPointsPage from './pages/Admin/AdminPointsPage';
import CartPage from './pages/Cart/CartPage';
import PointsPage from './pages/Points';
import { useAuthStore } from './store/authStore';

const App: React.FC = () => {
  const { token } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route
          path="/"
          element={token ? <Layout /> : <Navigate to="/login" replace />}
        >
          <Route index element={<Home />} />
          <Route path="computers" element={<ComputerList />} />
          <Route path="computers/:id" element={<ComputerDetail />} />
          <Route path="computers/publish" element={<ComputerPublish />} />
          <Route path="recycle" element={<RecycleList />} />
          <Route path="donation" element={<DonationList />} />
          <Route path="profile" element={<Profile />} />
          <Route path="orders" element={<OrderList />} />
          <Route path="orders/:orderId" element={<OrderDetail />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="points" element={<PointsPage />} />
          <Route path="payment/:orderId" element={<PaymentPage />} />
          <Route path="recycler" element={<RecyclerPage />} />
          <Route path="admin/audit" element={<AdminAuditPage />} />
          <Route path="admin/recycle" element={<AdminRecyclePage />} />
          <Route path="admin/points" element={<AdminPointsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
