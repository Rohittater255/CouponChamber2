'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { couponsData } from '../data/coupons';
import CouponCard from '../components/CouponCard';
import Pagination from '../components/Pagination';
import { Coupon } from '../types';

const ITEMS_PER_PAGE = 6;

const HomePage: React.FC = () => {
  const searchParams = useSearchParams();
  const category = searchParams.get('category');

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    setActiveCategory(category);
    setCurrentPage(1); // Reset page when category changes
  }, [category]);

  const filteredCoupons = useMemo(() => {
    let coupons = couponsData;

    if (activeCategory) {
      coupons = coupons.filter(coupon => coupon.category === activeCategory);
    }

    if (!searchTerm) {
      return coupons;
    }

    return coupons.filter(coupon =>
      coupon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coupon.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coupon.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, activeCategory]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredCoupons.length / ITEMS_PER_PAGE);
  const paginatedCoupons = filteredCoupons.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <section className="text-center bg-blue-600 text-white py-16 md:py-20 rounded-lg shadow-xl mb-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Find Your Next Great Deal</h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Search for the best referral codes and discounts from top brands.
          </p>
          <div className="max-w-xl mx-auto">
            <div className="relative">
               <label htmlFor="search-input" className="sr-only">Search for brands, categories...</label>
              <input
                id="search-input"
                type="search"
                placeholder="Search for brands, categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full py-4 px-6 rounded-full text-gray-800 shadow-inner focus:outline-none focus:ring-4 focus:ring-blue-300"
              />
              <svg className="w-6 h-6 text-gray-400 absolute right-6 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center md:text-left">Latest Offers</h2>
        {paginatedCoupons.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedCoupons.map((coupon: Coupon) => (
                <CouponCard key={coupon.id} coupon={coupon} />
              ))}
            </div>
            {totalPages > 1 && (
               <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">No offers found matching your criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
