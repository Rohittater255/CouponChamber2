'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const categories = ['Travel', 'Finance', 'Food', 'Utilities'];

const Header: React.FC = () => {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get('category');

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-800 transition-colors">
            CouponChamber
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className={`text-gray-600 hover:text-blue-600 transition-colors pb-1 border-b-2 ${
                !activeCategory
                  ? 'border-blue-600 text-blue-600 font-semibold'
                  : 'border-transparent'
              }`}
            >
              All
            </Link>
            {categories.map(category => (
              <Link
                key={category}
                href={{ pathname: '/', query: { category: category } }}
                className={`text-gray-600 hover:text-blue-600 transition-colors pb-1 border-b-2 ${
                  activeCategory === category
                    ? 'border-blue-600 text-blue-600 font-semibold'
                    : 'border-transparent'
                }`}
              >
                {category}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
