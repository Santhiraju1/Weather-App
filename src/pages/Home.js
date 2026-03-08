import React from 'react';

const HomePage = () => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        margin: 0,
        padding: 0,
        backgroundImage: 'url(https://cdn.pixabay.com/photo/2015/09/05/20/07/cabin-924958_1280.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div
        style={{
          textAlign: 'center',
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
          padding: '20px',
          borderRadius: '8px',
          maxWidth: '80%',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        }}
      >
        <h1>Welcome Back!</h1>
        <p>We're glad to have you here. Explore and enjoy your experience!</p>
      </div>
    </div>
  );
};

export default HomePage;








