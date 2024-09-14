import React, { useState } from 'react';
import './App.css';
import { AllRoutes } from './routes/AllRoutes'; 

// Ensure these components exist and are correctly imported
import { Header, Footer, Sidebar } from './components'; 

import Login from './pages/Login'; 
import Signup from './pages/Signup'; 

function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const toggleForm = (formType) => {
    if (isFormVisible && ((formType === 'login' && isLogin) || (formType === 'signup' && !isLogin))) {
      setIsFormVisible(false);
    } else {
      setIsLogin(formType === 'login');
      setIsFormVisible(true);
    }
  };

  const closeForm = () => {
    setIsFormVisible(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1">
        <aside className="w-64 bg-gray-800 text-white fixed top-0 left-0 h-screen">
          <Sidebar />
        </aside>
        <main className="flex-1 ml-64 pt-16 p-4 bg-gray-100">
          <div className="min-h-[calc(100vh-60px)]">
            <AllRoutes />
          </div>
          {isFormVisible && (
            <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
              <div className="bg-white p-8 rounded-lg shadow-lg max-w-sm w-full">
                {isLogin ? (
                  <Login toggleForm={toggleForm} />
                ) : (
                  <Signup toggleForm={toggleForm} />
                )}
              </div>
            </div>
          )}
        </main>
      </div>
      <Footer className="bg-blue-800 text-white p-4 mt-auto" />
    </div>
  );
}

export default App;






