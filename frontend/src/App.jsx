import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Auth } from './pages/authPage/Auth'
import {Home} from './pages/homePage/Home'
import {ProtectedRoute} from './components/ProtectedRoute'
import {Profile} from './pages/profilePage/Profile'
import { Resume } from './pages/resumePage/Resume';
import OrganizationHome from './components/organization/OrganizationHome';

export function App() {
  const [showAuth, setShowAuth] = useState('start');
  const [role, setRole] = useState('user'); // для примера
  console.log(showAuth)
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StartScreen />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
          }
        />
        <Route path='/profile' element={
          <ProtectedRoute>
            <Profile/>
          </ProtectedRoute>
          }
        />
        <Route path='/profile/resume' element={
            <ProtectedRoute>
              <Resume/>
            </ProtectedRoute>
          }
        />
        <Route path='/organization' element={
            <ProtectedRoute>
              <OrganizationHome/>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}



function StartScreen(){
  return(
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-orange-400 via-purple-500 to-orange-500 animate-gradient-x">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-12 w-full max-w-4xl flex flex-col items-center transform transition-all duration-1000 animate-fade-in">
        <div className="text-6xl mb-8 animate-bounce">🚀</div>
        <h1 className="text-6xl font-extrabold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
          Платформа карьерного роста
        </h1>
        <p className="text-xl text-gray-200 mb-8 text-center max-w-2xl leading-relaxed">
          Место где студенты, работодатели и университеты находят друг друга для новых возможностей и профессионального развития
        </p>
        <button
          className="bg-gradient-to-r from-orange-400 via-purple-500 px-6 py-3 rounded-4xl font-bold text-white text-xl shadow-lg hover:scale-105 transition-transform"
          onClick={() => window.location.href = '/auth'}
        >
          Начать путь
        </button>
      </div>
    </div>
  )
}