import React, { useState, useEffect } from 'react';
import {
  Layout,
  Menu,
  Button,
  Avatar,
  Dropdown,
  Space,
  Card,
  Statistic,
  Row,
  Col,
  Typography
} from 'antd';
import {
  SearchOutlined,
  UserOutlined,
  HeartOutlined,
  SettingOutlined,
  LogoutOutlined,
  DashboardOutlined,
  TeamOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import StudentSearch from './StudentSearch';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const OrganizationHome = () => {
  const [selectedKey, setSelectedKey] = useState('search');
  const [organizationInfo, setOrganizationInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Получаем информацию об организации из localStorage или API
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    setOrganizationInfo(userInfo);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    navigate('/auth');
  };

  const menuItems = [
    {
      key: 'search',
      icon: <SearchOutlined />,
      label: 'Поиск студентов',
    },
    {
      key: 'saved',
      icon: <HeartOutlined />,
      label: 'Сохраненные',
    },
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Статистика',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Настройки',
    },
  ];

  const userMenu = (
    <Menu>
      <Menu.Item key="profile" icon={<UserOutlined />}>
        Профиль организации
      </Menu.Item>
      <Menu.Item key="settings" icon={<SettingOutlined />}>
        Настройки
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="logout" icon={<LogoutOutlined />} onClick={handleLogout}>
        Выйти
      </Menu.Item>
    </Menu>
  );

  const renderContent = () => {
    switch (selectedKey) {
      case 'search':
        return <StudentSearch />;

      case 'saved':
        return (
          <Card title="💖 Сохраненные студенты">
            <p>Здесь будут отображаться студенты, которых вы сохранили в избранное.</p>
            <p>Пока что список пуст. Найдите студентов через поиск и сохраните интересных кандидатов!</p>
          </Card>
        );

      case 'dashboard':
        return (
          <div>
            <Title level={2}>📊 Статистика поиска</Title>
            <Row gutter={16}>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Всего поисков"
                    value={0}
                    prefix={<SearchOutlined />}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Найдено студентов"
                    value={0}
                    prefix={<TeamOutlined />}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Сохранено в избранное"
                    value={0}
                    prefix={<HeartOutlined />}
                  />
                </Card>
              </Col>
              <Col span={6}>
                <Card>
                  <Statistic
                    title="Успешных контактов"
                    value={0}
                    suffix="/ 0"
                  />
                </Card>
              </Col>
            </Row>
          </div>
        );

      case 'settings':
        return (
          <Card title="⚙️ Настройки организации">
            <p>Здесь можно будет настроить параметры поиска, уведомления и другие настройки.</p>
            <ul>
              <li>Параметры поиска по умолчанию</li>
              <li>Уведомления о новых кандидатах</li>
              <li>Интеграция с HR системами</li>
              <li>Настройки приватности</li>
            </ul>
          </Card>
        );

      default:
        return <StudentSearch />;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{
        padding: '0 24px',
        background: '#fff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Title level={3} style={{ margin: 0, color: '#1890ff' }}>
            🏢 HR Platform
          </Title>
        </div>

        <Space>
          <span>Добро пожаловать, {organizationInfo?.organizationName || 'Организация'}</span>
          <Dropdown overlay={userMenu} trigger={['click']}>
            <Button type="text">
              <Space>
                <Avatar icon={<UserOutlined />} />
                <span>{organizationInfo?.organizationName || 'Организация'}</span>
              </Space>
            </Button>
          </Dropdown>
        </Space>
      </Header>

      <Layout>
        <Sider width={250} style={{ background: '#fff' }}>
          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            onClick={({ key }) => setSelectedKey(key)}
            items={menuItems}
            style={{ height: '100%', borderRight: 0 }}
          />
        </Sider>

        <Layout style={{ padding: 0 }}>
          <Content style={{
            margin: 0,
            background: '#f5f5f5',
            minHeight: 'calc(100vh - 64px)'
          }}>
            {renderContent()}
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default OrganizationHome;
