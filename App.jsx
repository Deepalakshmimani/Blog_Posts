import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavbarComponent from './NavbarComponent';
import HomePage from './HomePage';
import PostsPage from './PostsPage';
import './App.css'; 
function App() {
  return (
    <div>
      <NavbarComponent />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts" element={<PostsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;