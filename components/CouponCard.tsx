import React from 'react';
import { Link } from 'react-router-dom';
import { Coupon } from '../types';

interface CouponCardProps {
  coupon: Coupon;
}

const CouponCard: React.FC<CouponCardProps> = ({ coupon }) => {
  return (
    <Link to={`/post/${coupon.id}`} className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group h-full">
      <div className="p-6 flex flex-col h-full">
        <div className="flex justify-between items-start mb-2 gap-4">
          <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
            {coupon.title}
          </h3>
          <span className="flex-shrink-0 text-xs font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            {coupon.category}
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-4 flex-grow line-clamp-3">{coupon.shortDescription}</p>
        <div className="flex justify-between items-center text-sm mt-auto">
          <span className="font-semibold text-gray-700">{coupon.brand}</span>
          <span className="font-bold text-blue-600 group-hover:underline">
            View Offer &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CouponCard;