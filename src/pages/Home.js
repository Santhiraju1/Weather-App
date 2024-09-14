import React from 'react';

const HomePage = () => {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh', 
      marginTop: '0px', 
      marginLeft:'0px',
      marginRight:'px',
     
      backgroundImage: 'url(https://cdn.pixabay.com/photo/2015/09/05/20/07/cabin-924958_1280.jpg)', 
      backgroundSize: 'cover', 
      backgroundPosition: 'center'
    }}>
      <div style={{ 
        textAlign: 'center', 
        backgroundColor: 'rgba(255, 255, 255, 0.7)', 
        padding: '20px', 
        borderRadius: '8px' 
      }}>
        <h1>Welcome Back!</h1>
        <p>We're glad to have you here. Explore and enjoy your experience!</p>
      </div>
    </div>
  );
};

export default HomePage;







