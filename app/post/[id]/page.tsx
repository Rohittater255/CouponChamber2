import React from 'react';
import Link from 'next/link';
import { couponsData } from '../../../data/coupons';
import type { Metadata } from 'next';
import PostDetails from '../../../components/PostDetails';
import { Coupon } from '../../../types';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const coupon = couponsData.find(c => c.id === params.id);

  if (!coupon) {
    return {
      title: 'Offer Not Found',
      description: 'The coupon offer you are looking for could not be found.',
    };
  }

  return {
    title: coupon.title,
    description: coupon.shortDescription,
    openGraph: {
      title: coupon.title,
      description: coupon.shortDescription,
      type: 'article',
      url: `/post/${coupon.id}`,
    },
  };
}

export function generateStaticParams() {
  return couponsData.map(coupon => ({
    id: coupon.id,
  }));
}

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

const PostPage = ({ params }: { params: { id: string } }) => {
  const { id } = params;
  const coupon: Coupon | undefined = couponsData.find(c => c.id === id);

  if (!coupon) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">Oops! Offer not found.</h1>
        <p className="text-gray-600 mb-8">We couldn't find the coupon you were looking for.</p>
        <Link href="/" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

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

      <PostDetails coupon={coupon} />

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
