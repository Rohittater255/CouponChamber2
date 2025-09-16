import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { couponsData } from '../data/coupons';

const PostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isCopied, setIsCopied] = useState(false);
  const coupon = couponsData.find(c => c.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCopy = () => {
    if (coupon) {
      navigator.clipboard.writeText(coupon.code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  if (!coupon) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">Oops! Offer not found.</h1>
        <p className="text-gray-600 mb-8">We couldn't find the coupon you were looking for.</p>
        <Link to="/" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="flex justify-between items-center py-3 border-b border-gray-200">
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="text-sm font-semibold text-gray-900 text-right">{value}</dd>
    </div>
  );

  const SignupStepItem: React.FC<{ index: number; text: string; image?: string }> = ({ index, text, image }) => (
    <li className="space-y-3">
      <div className="flex items-start">
        <span className="flex-shrink-0 h-8 w-8 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mr-4">{index + 1}</span>
        <span className="text-gray-700 mt-1">{text}</span>
      </div>
      {image && (
        <div className="pl-12">
          <img 
            src={image} 
            alt={`Step ${index + 1} visual guide`} 
            className="w-full max-w-md rounded-lg shadow-lg border border-gray-200" 
            loading="lazy"
          />
        </div>
      )}
    </li>
  );
  
  const TextStepItem: React.FC<{ index: number; text: string }> = ({ index, text }) => (
     <li className="flex items-start">
      <span className="flex-shrink-0 h-8 w-8 flex items-center justify-center bg-blue-600 text-white font-bold rounded-full mr-4">{index + 1}</span>
      <span className="text-gray-700 mt-1">{text}</span>
    </li>
  );

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 sm:p-8 md:p-10 rounded-lg shadow-lg">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-3">
          {coupon.title}
        </h1>
        <p className="text-lg text-gray-600">
          {coupon.fullDescription}
        </p>
      </header>

      <section className="mb-10 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Offer Details</h2>
        <dl>
            <div className="flex flex-wrap justify-between items-center py-3 border-b border-gray-200 gap-2">
              <dt className="text-sm font-medium text-gray-500">Referral Code</dt>
              <dd 
                className="font-mono text-base sm:text-lg font-bold text-blue-700 tracking-wider border-2 border-dashed border-blue-300 rounded px-3 py-1.5 sm:px-4 sm:py-2 bg-white cursor-pointer select-all" 
                onClick={handleCopy} 
                title="Click to copy"
                aria-live="polite"
              >
                  {coupon.code}
              </dd>
            </div>
             {isCopied && <div className="text-right text-sm text-green-600 -mt-1">Copied to clipboard!</div>}
          <DetailRow label="Download Link" value={coupon.link} />
          <DetailRow label="Signup Bonus" value={coupon.signupBonus} />
          <DetailRow label="Referral Bonus" value={coupon.referralBonus} />
          <DetailRow label="Offer Validity" value={coupon.validity} />
        </dl>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Signup with {coupon.brand} Referral Code?</h2>
        <ol className="space-y-6">
          {coupon.howToSignup.map((step, index) => (
            <SignupStepItem key={index} index={index} text={step.text} image={step.image} />
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Refer and Earn?</h2>
         <ol className="space-y-4">
          {coupon.howToRefer.map((step, index) => (
             <TextStepItem key={index} index={index} text={step} />
          ))}
        </ol>
      </section>
    </div>
  );
};

export default PostPage;
