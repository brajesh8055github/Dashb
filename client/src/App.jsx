import React from 'react';
import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Welcome from './pages/Welcome'; 

function Private({children}){
  const {user} = React.useContext(AuthContext);
  if(!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />

          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          
          <Route 
            path="/dashboard" 
            element={<Private><Dashboard/></Private>}
          />
          <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
