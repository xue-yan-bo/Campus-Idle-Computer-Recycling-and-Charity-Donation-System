import React, { useState, useEffect } from 'react';
import { Layout as AntLayout, Menu, Dropdown, Avatar, Space, Badge } from 'antd';
import {
  HomeOutlined,
  LaptopOutlined,
  ReconciliationOutlined,
  HeartOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  CheckCircleOutlined,
  TrophyOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { getCartCount } from '../../api/cart';
import './index.css';

const { Header, Content, Footer } = AntLayout;

const Layout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { userInfo, clearAuth } = useAuthStore();
  const [cartCount, setCartCount] = useState(0);

  // 获取购物车数量
  useEffect(() => {
    const fetchCartCount = async () => {
      try {
        const result = await getCartCount() as any;
        setCartCount(result?.count || 0);
      } catch (error) {
        // 忽略错误
      }
    };
    fetchCartCount();
    // 每30秒刷新一次
    const interval = setInterval(fetchCartCount, 30000);
    return () => clearInterval(interval);
  }, []);

  // 根据用户角色显示不同菜单
  const menuItems = React.useMemo(() => {
    const role = userInfo?.role;

    // 管理员菜单
    if (role === 'ADMIN') {
      return [
        { key: '/', label: '首页', icon: <HomeOutlined /> },
        { key: '/admin/audit', label: '电脑审核', icon: <CheckCircleOutlined /> },
        { key: '/admin/recycle', label: '回收管理', icon: <ReconciliationOutlined /> },
        { key: '/admin/points', label: '积分管理', icon: <TrophyOutlined /> },
      ];
    }

    // 回收员菜单
    if (role === 'RECYCLER') {
      return [
        { key: '/', label: '首页', icon: <HomeOutlined /> },
        { key: '/recycler', label: '回收管理', icon: <ReconciliationOutlined /> },
      ];
    }

    // 普通用户菜单
    return [
      { key: '/', label: '首页', icon: <HomeOutlined /> },
      { key: '/computers', label: '购买电脑', icon: <LaptopOutlined /> },
      { key: '/computers/publish', label: '发布电脑', icon: <LaptopOutlined /> },
      { key: '/cart', label: '购物车', icon: <ShoppingCartOutlined /> },
      { key: '/donation', label: '捐赠管理', icon: <HeartOutlined /> },
      { key: '/points', label: '积分商城', icon: <TrophyOutlined /> },
    ];
  }, [userInfo?.role]);

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  const userMenuItems = React.useMemo(() => [
    {
      key: 'orders',
      label: '我的订单',
      icon: <UserOutlined />,
      onClick: () => navigate('/orders'),
    },
    {
      key: 'profile',
      label: '个人中心',
      icon: <UserOutlined />,
      onClick: () => navigate('/profile'),
    },
    {
      key: 'settings',
      label: '设置',
      icon: <SettingOutlined />,
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      label: '退出登录',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ], [navigate]);

  return (
    <AntLayout className="layout">
      <Header className="header">
        <div className="logo">校园电脑回收系统</div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ flex: 1, minWidth: 0 }}
        />
        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
          <Space className="user-info">
            {/* 购物车图标 */}
            {userInfo?.role === 'USER' && (
              <Badge count={cartCount} size="small" offset={[5, -5]}>
                <ShoppingCartOutlined
                  style={{ fontSize: 20, cursor: 'pointer', color: '#fff' }}
                  onClick={() => navigate('/cart')}
                />
              </Badge>
            )}
            <Avatar icon={<UserOutlined />} src={userInfo?.avatarUrl} />
            <span>{userInfo?.realName || userInfo?.username}</span>
          </Space>
        </Dropdown>
      </Header>
      <Content className="content">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </Content>
      <Footer className="footer">
        校园闲置电脑回收与公益捐赠系统 ©2024
      </Footer>
    </AntLayout>
  );
};

export default Layout;
