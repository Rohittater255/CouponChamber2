'use client';

import React, { useState } from 'react';
import { Coupon } from '../types';

interface PostDetailsProps {
  coupon: Coupon;
}

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="flex justify-between items-center py-3 border-b border-gray-200">
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="text-sm font-semibold text-gray-900 text-right">{value}</dd>
    </div>
);

const PostDetails: React.FC<PostDetailsProps> = ({ coupon }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section className="mb-10 bg-blue-50 border border-blue-200 rounded-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Offer Details</h2>
      <dl>
        <div className="flex flex-wrap justify-between items-center py-3 border-b border-gray-200 gap-4">
          <dt className="text-sm font-medium text-gray-500">Referral Code</dt>
          <dd className="flex items-center gap-2">
            <span className="font-mono text-lg font-bold text-blue-700 tracking-wider border-2 border-dashed border-blue-300 rounded px-4 py-2 bg-white select-all">
              {coupon.code}
            </span>
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              aria-live="polite"
            >
              {isCopied ? 'Copied!' : 'Copy'}
            </button>
          </dd>
        </div>
        <DetailRow label="Download Link" value={coupon.link} />
        <DetailRow label="Signup Bonus" value={coupon.signupBonus} />
        <DetailRow label="Referral Bonus" value={coupon.referralBonus} />
        <DetailRow label="Offer Validity" value={coupon.validity} />
      </dl>
    </section>
  );
};

export default PostDetails;
