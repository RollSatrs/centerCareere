import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
export function Auth() {
  const scaleAnimation = 'hover:scale-105 focus-within:scale-105 w-full'
  const navigate = useNavigate();
  const defaultStyleInput = "w-full border border-gray-300 rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400 hover:scale-105 focus-within:scale-105"
  const miniDefaultStyleInput = "border border-gray-300 rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400 hover:scale-105 focus-within:scale-105"
  const [role, setRole] = useState('user');
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    // Для студентов
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    
    // Для организаций
    orgName: '',
    bin: '',
    orgEmail: '',
    orgPhone: '',
    industry: '',
    location: '',
    contactPerson: '',
    
    // Для сотрудника организации
    empFirstName: '',
    empLastName: '',
    empMiddleName: '',
    empPosition: '',
    empEmail: '',
    empPhone: '',
    empPassword: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    let endpoint, requestData;
    
    if (role === 'user') {
      endpoint = isRegister ? '/api/auth/stud/register' : '/api/auth/stud/login';

      requestData = {
        ...(isRegister && { 
          firstName: formData.firstName, 
          lastName: formData.lastName,
          phoneNumber: formData.phoneNumber 
        }),
        email: formData.email,
        password: formData.password
      };
    } else {
      endpoint = isRegister ? '/api/auth/org/register' : '/api/auth/org/login';
      requestData = {
        ...(isRegister && { 
          orgName: formData.orgName,
          bin: formData.bin,
          orgPhone: formData.orgPhone,
          industry: formData.industry,
          location: formData.location,
          contactPerson: formData.contactPerson,
          // Данные сотрудника
          employee: {
            firstName: formData.empFirstName,
            lastName: formData.empLastName,
            middleName: formData.empMiddleName,
            position: formData.empPosition,
            email: formData.empEmail,
            phoneNumber: formData.empPhone,
            password: formData.empPassword
          }
        }),
        orgEmail: formData.orgEmail,
        password: formData.password
      };
    }
    
    try {
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });
      
      const data = await response.json();
      
      if (response.ok&& data.token) {
        localStorage.setItem('token', data.token);
        navigate('/home');
      } else {
        alert(data.message || 'Ошибка');
      }
    } catch (error) {
      alert('Ошибка соединения с сервером');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen w-full bg-[url('/authPageTwo.jpg')] bg-cover bg-center font-poppins px-8">
      <div className="absolute inset-0 bg-orange-300/20 backdrop-blur-sm z-0"></div>
      <div className="fixed inset-0 flex items-center justify-end pr-20">
        <div className="bg-white-1 backdrop-blur-3xl rounded-2xl shadow-2xl p-8 w-full max-w-md text-black transform transition-all duration-500 hover:shadow-3xl overflow-y-auto max-h-[90vh]">
          <div className="flex mb-6 justify-center gap-2 bg-gray-100 rounded-lg p-1">
            <button
              className={`flex items-center gap-2 px-4 py-3 rounded-lg font-bold transition-all duration-300 flex-1 justify-center ${
                role === 'org' 
                  ? 'bg-white text-gray-700 shadow-sm transform scale-105' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              onClick={() => setRole('org')}
            >
              <span>🏢</span> Организация
            </button>
            <button
              className={`flex items-center gap-2 px-4 py-3 rounded-lg font-bold transition-all duration-300 flex-1 justify-center ${
                role === 'user' 
                  ? 'bg-white text-gray-700 shadow-sm transform scale-105' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              onClick={() => setRole('user')}
            >
              <span>🧑‍🎓</span> Пользователь
            </button>
          </div>
          
          <div className="flex justify-center gap-2 mb-8 bg-gray-50 rounded-lg p-1">
            <button
              className={`py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex-1 ${
                isRegister 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg transform scale-105' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
              onClick={() => setIsRegister(true)}
            >
              Регистрация
            </button>
            <button
              className={`py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex-1 ${
                !isRegister 
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg transform scale-105' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
              onClick={() => setIsRegister(false)}
            >
              Вход
            </button>
          </div>
          
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {isRegister && role === 'user' && (
              <div className="grid grid-cols-2 gap-3 animate-fade-in">
                <input 
                  type="text" 
                  name="firstName"
                  placeholder="Имя" 
                  className= {`${miniDefaultStyleInput}`}
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required={isRegister}
                />
                <input 
                  type="text" 
                  name="lastName"
                  placeholder="Фамилия" 
                  className={`${miniDefaultStyleInput}`}
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required={isRegister}
                />
              </div>
            )}
            
            {isRegister && role === 'user' && (
              <div className='transition-transform duration-200 hover:scale-105 focus-within:scale-105 w-full'>
                <PhoneInput
                  country={'kz'}
                  value={formData.phoneNumber}
                  onChange={phone => setFormData({...formData, phoneNumber:phone})}
                  inputProps={{
                    name:'phoneNumber',
                    required: isRegister,
                    className: 'border border-gray-300 rounded-lg px-4 py-3 text-black w-full pl-12'
                  }}
                />
              </div>
              // <input 
              //   type="tel" 
              //   name="phoneNumber"
              //   placeholder="Телефон" 
              //   className="border border-gray-300 rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-400 animate-fade-in"
              //   value={formData.phoneNumber}
              //   onChange={handleInputChange}
              //   required={isRegister}
              // />
            )}

            {isRegister && role === 'org' && (
              <div className="space-y-3 animate-fade-in">
                <input 
                  type="text" 
                  name="orgName"
                  placeholder="Название организации" 
                  className={`${defaultStyleInput}`}
                  value={formData.orgName}
                  onChange={handleInputChange}
                  required={isRegister}
                />
                <input 
                  type="text" 
                  name="bin"
                  placeholder="БИН организации" 
                  className={`${defaultStyleInput}`}
                  value={formData.bin}
                  onChange={handleInputChange}
                  required={isRegister}
                />
                <input 
                  type="tel" 
                  name="orgPhone"
                  placeholder="Телефон организации" 
                  className={`${defaultStyleInput}`}
                  value={formData.orgPhone}
                  onChange={handleInputChange}
                  required={isRegister}
                />
                <input 
                  type="text" 
                  name="industry"
                  placeholder="Отрасль (необязательно)" 
                  className={`${defaultStyleInput}`}
                  value={formData.industry}
                  onChange={handleInputChange}
                />
                <input 
                  type="text" 
                  name="location"
                  placeholder="Местоположение (необязательно)" 
                  className={`${defaultStyleInput}`}
                  value={formData.location}
                  onChange={handleInputChange}
                />
                <input 
                  type="text" 
                  name="contactPerson"
                  placeholder="Контактное лицо (необязательно)" 
                  className={`${defaultStyleInput}`}
                  value={formData.contactPerson}
                  onChange={handleInputChange}
                />
              </div>
            )}

            {isRegister && role === 'org' && (
              <div className="space-y-3 animate-fade-in">
                <div className="text-gray-600 font-semibold text-center mb-3 bg-gray-50 py-2 px-4 rounded-lg">
                  👤 Данные сотрудника организации
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="text" 
                    name="empFirstName"
                    placeholder="Имя сотрудника" 
                    className={`${miniDefaultStyleInput}`}
                    value={formData.empFirstName}
                    onChange={handleInputChange}
                    required={isRegister && role === 'org'}
                  />
                  <input 
                    type="text" 
                    name="empLastName"
                    placeholder="Фамилия сотрудника" 
                    className={`${miniDefaultStyleInput}`}
                    value={formData.empLastName}
                    onChange={handleInputChange}
                    required={isRegister && role === 'org'}
                  />
                </div>
                <input 
                  type="text" 
                  name="empMiddleName"
                  placeholder="Отчество сотрудника" 
                  className={`${defaultStyleInput}`}
                  value={formData.empMiddleName}
                  onChange={handleInputChange}
                />
                <input 
                  type="text" 
                  name="empPosition"
                  placeholder="Должность" 
                  className={`${defaultStyleInput}`}
                  value={formData.empPosition}
                  onChange={handleInputChange}
                  required={isRegister && role === 'org'}
                />
                <input 
                  type="email" 
                  name="empEmail"
                  placeholder="E-mail сотрудника" 
                  className={`${defaultStyleInput}`}
                  value={formData.empEmail}
                  onChange={handleInputChange}
                  required={isRegister && role === 'org'}
                />
                <div className='transition-transform duration-200 hover:scale-105 focus-within:scale-105 w-full'>
                  <PhoneInput
                    country={'kz'}
                    value={formData.phoneNumber}
                    onChange={phone => setFormData({...formData, phoneNumber:phone})}
                    inputProps={{
                      name:'phoneNumber',
                      required: isRegister,
                      className: 'border border-gray-300 rounded-lg px-4 py-3 text-black w-full pl-12'
                    }}
                  />
                </div>
                {/* <input 
                  type="tel" 
                  name="empPhone"
                  placeholder="Контактный телефон сотрудника" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-300 hover:border-gray-400"
                  value={formData.empPhone}
                  onChange={handleInputChange}
                  required={isRegister && role === 'org'}
                /> */}
                <input 
                  type="password" 
                  name="empPassword"
                  placeholder="Пароль для сотрудника" 
                  className={`${defaultStyleInput}`}
                  value={formData.empPassword}
                  onChange={handleInputChange}
                  required={isRegister && role === 'org'}
                />
              </div>
            )}
            
            <input 
              type="email" 
              name={role === 'org' ? 'orgEmail' : 'email'}
              placeholder={role === 'org' ? 'E-mail организации' : 'E-mail'} 
              className={`${defaultStyleInput}`}
              value={role === 'org' ? formData.orgEmail : formData.email}
              onChange={handleInputChange}
              required
            />
            <input 
              type="password" 
              name="password"
              placeholder="Пароль" 
              className= {`${defaultStyleInput}`}
              value={formData.password}
              onChange={handleInputChange}
              required
            />
            {isRegister && (
              <input 
                type="password" 
                name="confirmPassword"
                placeholder="Повторите пароль" 
                className={`${defaultStyleInput}`}
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required={isRegister}
              />
            )}
            <button 
              type="submit" 
              className="mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              {isRegister ? (role === 'org' ? '🏢 Зарегистрировать организацию' : '🚀 Зарегистрироваться') : '🔑 Войти'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
