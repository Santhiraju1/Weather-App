import React from 'react';

const Footer = () => {
  return (
    <footer className="footer bg-blue-800 text-white p-4 mt-4" style={{ marginLeft: '250px', width: 'calc(100% - 250px)' }}>
    <div className="container mx-auto text-center">
      <p>&copy; {new Date().getFullYear()} WeatherApp. All rights reserved.</p>
    </div>
  </footer>

  );
};

export default Footer;




