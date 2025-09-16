import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} CouponChamber. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
