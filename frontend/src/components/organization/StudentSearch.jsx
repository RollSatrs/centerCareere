import React, { useState } from 'react';
import {
  Input,
  Button,
  Card,
  List,
  Avatar,
  Tag,
  Space,
  Spin,
  Empty,
  Modal,
  Rate,
  Descriptions,
  Divider,
  message
} from 'antd';
import {
  SearchOutlined,
  UserOutlined,
  HeartOutlined,
  EyeOutlined,
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
  PhoneOutlined
} from '@ant-design/icons';

const { Search } = Input;
const { Meta } = Card;

const StudentSearch = () => {
  const [loading, setLoading] = useState(false);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Поиск студентов через ИИ
  const handleSearch = async (query) => {
    if (!query.trim()) {
      message.warning('Введите поисковый запрос');
      return;
    }

    setLoading(true);
    setSearchQuery(query);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:3000/api/organization/search-students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          query: query,
          filters: {}
        })
      });

      const data = await response.json();

      if (data.success) {
        setStudents(data.students);
        message.success(`Найдено ${data.studentsFound} студентов`);
      } else {
        message.error(data.error || 'Ошибка поиска');
      }
    } catch (error) {
      console.error('Ошибка поиска:', error);
      message.error('Ошибка соединения с сервером');
    } finally {
      setLoading(false);
    }
  };

  // Показать детали студента
  const showStudentDetails = async (student) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:3000/api/organization/student/${student.id}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        setSelectedStudent(data.student);
        setDetailModalVisible(true);
      } else {
        message.error('Ошибка загрузки деталей студента');
      }
    } catch (error) {
      console.error('Ошибка:', error);
      message.error('Ошибка соединения с сервером');
    }
  };

  // Сохранить студента в избранное
  const saveStudent = async (studentId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:3000/api/organization/save-student', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          studentId: studentId,
          notes: 'Интересный кандидат'
        })
      });

      const data = await response.json();

      if (data.success) {
        message.success('Студент добавлен в избранное');
      } else {
        message.error('Ошибка сохранения');
      }
    } catch (error) {
      console.error('Ошибка:', error);
      message.error('Ошибка соединения с сервером');
    }
  };

  // Форматирование навыков
  const renderSkills = (skills) => {
    return skills.map((skill, index) => (
      <Tag key={index} color="blue" style={{ marginBottom: 4 }}>
        {skill}
      </Tag>
    ));
  };

  // Рендер карточки студента
  const renderStudentCard = (student) => (
    <Card
      key={student.id}
      style={{ marginBottom: 16 }}
      actions={[
        <Button
          type="text"
          icon={<EyeOutlined />}
          onClick={() => showStudentDetails(student)}
        >
          Подробнее
        </Button>,
        <Button
          type="text"
          icon={<HeartOutlined />}
          onClick={() => saveStudent(student.id)}
        >
          Сохранить
        </Button>
      ]}
    >
      <Meta
        avatar={<Avatar size={64} icon={<UserOutlined />} />}
        title={
          <Space direction="vertical" size={0}>
            <span style={{ fontSize: 18, fontWeight: 'bold' }}>
              {student.firstName} {student.lastName}
            </span>
            <Rate disabled defaultValue={Math.min(5, Math.max(1, student.aiScore / 10))} />
            <span style={{ color: '#52c41a', fontWeight: 'bold' }}>
              ИИ Совпадение: {student.aiScore}%
            </span>
          </Space>
        }
        description={
          <Space direction="vertical" size={8} style={{ width: '100%' }}>
            <div>
              <strong>Университет:</strong> {student.mockData?.university}
            </div>
            <div>
              <strong>Специальность:</strong> {student.mockData?.specialty}
            </div>
            <div>
              <strong>Курс:</strong> {student.mockData?.course} | <strong>GPA:</strong> {student.mockData?.gpa}
            </div>
            <div>
              <strong>Навыки:</strong>
              <div style={{ marginTop: 4 }}>
                {renderSkills(student.mockData?.skills || [])}
              </div>
            </div>
            <div>
              <strong>Опыт:</strong> {student.mockData?.experience}
            </div>
            {student.matchReasons?.length > 0 && (
              <div>
                <strong>Почему подходит:</strong>
                <ul style={{ margin: '4px 0', paddingLeft: 16 }}>
                  {student.matchReasons.map((reason, index) => (
                    <li key={index} style={{ color: '#52c41a' }}>{reason}</li>
                  ))}
                </ul>
              </div>
            )}
          </Space>
        }
      />
    </Card>
  );

  return (
    <div style={{ padding: 24 }}>
      <Card title="🤖 ИИ Поиск Студентов" style={{ marginBottom: 24 }}>
        <Search
          placeholder="Опишите какого студента вы ищете (например: 'Frontend разработчик с опытом React')"
          enterButton={<Button type="primary" icon={<SearchOutlined />}>Найти с ИИ</Button>}
          size="large"
          onSearch={handleSearch}
          loading={loading}
          style={{ marginBottom: 16 }}
        />

        <div style={{ color: '#666', fontSize: 14 }}>
          💡 Примеры запросов: "Python разработчик с машинным обучением", "UX дизайнер из ВШЭ",
          "Студенты 3-4 курса по программированию", "Аналитик данных с опытом в банках"
        </div>
      </Card>

      {loading && (
        <div style={{ textAlign: 'center', padding: 48 }}>
          <Spin size="large" />
          <div style={{ marginTop: 16 }}>ИИ анализирует студентов...</div>
        </div>
      )}

      {!loading && students.length === 0 && searchQuery && (
        <Empty
          description="Студенты не найдены. Попробуйте изменить запрос."
          style={{ padding: 48 }}
        />
      )}

      {!loading && students.length > 0 && (
        <div>
          <div style={{ marginBottom: 16, fontWeight: 'bold', fontSize: 16 }}>
            Найдено {students.length} студентов по запросу: "{searchQuery}"
          </div>

          <List
            grid={{ gutter: 16, xs: 1, sm: 1, md: 2, lg: 2, xl: 2, xxl: 3 }}
            dataSource={students}
            renderItem={(student) => (
              <List.Item>
                {renderStudentCard(student)}
              </List.Item>
            )}
          />
        </div>
      )}

      {/* Модальное окно с деталями студента */}
      <Modal
        title={selectedStudent ? `${selectedStudent.firstName} ${selectedStudent.lastName} - Детали` : ''}
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            Закрыть
          </Button>,
          <Button key="save" type="primary" onClick={() => saveStudent(selectedStudent?.id)}>
            Сохранить в избранное
          </Button>
        ]}
        width={800}
      >
        {selectedStudent && (
          <div>
            <Descriptions bordered column={2}>
              <Descriptions.Item label="Имя" span={2}>
                {selectedStudent.firstName} {selectedStudent.lastName}
              </Descriptions.Item>
              <Descriptions.Item label="Email">
                <Space>
                  <MailOutlined />
                  {selectedStudent.email}
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Телефон">
                <Space>
                  <PhoneOutlined />
                  {selectedStudent.phone}
                </Space>
              </Descriptions.Item>
              <Descriptions.Item label="Город">
                {selectedStudent.city}
              </Descriptions.Item>
              <Descriptions.Item label="Пол">
                {selectedStudent.gender === 'male' ? 'Мужской' : 'Женский'}
              </Descriptions.Item>
              <Descriptions.Item label="Университет" span={2}>
                {selectedStudent.mockData?.university}
              </Descriptions.Item>
              <Descriptions.Item label="Специальность" span={2}>
                {selectedStudent.mockData?.specialty}
              </Descriptions.Item>
              <Descriptions.Item label="Курс">
                {selectedStudent.mockData?.course}
              </Descriptions.Item>
              <Descriptions.Item label="GPA">
                {selectedStudent.mockData?.gpa}
              </Descriptions.Item>
            </Descriptions>

            <Divider orientation="left">Навыки</Divider>
            <div style={{ marginBottom: 16 }}>
              {renderSkills(selectedStudent.mockData?.skills || [])}
            </div>

            <Divider orientation="left">Опыт работы</Divider>
            <p>{selectedStudent.mockData?.experience}</p>

            <Divider orientation="left">Проекты</Divider>
            <ul>
              {selectedStudent.mockData?.projects?.map((project, index) => (
                <li key={index}>{project}</li>
              ))}
            </ul>

            <Divider orientation="left">Достижения</Divider>
            <ul>
              {selectedStudent.mockData?.achievements?.map((achievement, index) => (
                <li key={index} style={{ color: '#52c41a' }}>{achievement}</li>
              ))}
            </ul>

            {selectedStudent.detailedInfo && (
              <>
                <Divider orientation="left">Дополнительная информация</Divider>
                <Descriptions bordered column={1}>
                  <Descriptions.Item label="Портфолио">
                    <Space>
                      <GithubOutlined />
                      <a href={selectedStudent.detailedInfo.portfolio} target="_blank" rel="noopener noreferrer">
                        {selectedStudent.detailedInfo.portfolio}
                      </a>
                    </Space>
                  </Descriptions.Item>
                  <Descriptions.Item label="LinkedIn">
                    <Space>
                      <LinkedinOutlined />
                      <a href={selectedStudent.detailedInfo.linkedIn} target="_blank" rel="noopener noreferrer">
                        {selectedStudent.detailedInfo.linkedIn}
                      </a>
                    </Space>
                  </Descriptions.Item>
                  <Descriptions.Item label="Ожидаемая зарплата">
                    {selectedStudent.detailedInfo.expectedSalary}
                  </Descriptions.Item>
                  <Descriptions.Item label="Формат работы">
                    {selectedStudent.detailedInfo.workFormat}
                  </Descriptions.Item>
                  <Descriptions.Item label="Языки">
                    {selectedStudent.detailedInfo.languages?.join(', ')}
                  </Descriptions.Item>
                </Descriptions>
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default StudentSearch;
