import { Coupon } from '../types';

export const couponsData: Coupon[] = [
  {
    id: 'drinkprime-1',
    title: 'Get ₹100 Joining Bonus with DrinkPrime',
    shortDescription: 'Instant ₹100 discount on your first plan purchase and a 7-day free trial.',
    brand: 'DrinkPrime',
    code: 'ZIHCQMNY',
    link: 'https://drinkprime.in/app',
    signupBonus: '₹100',
    referralBonus: '₹250',
    validity: 'First Time Users',
    fullDescription: 'DrinkPrime is India’s smartest IoT-enabled water purifier which allows you to access safe drinking water always.',
    howToSignup: [
      { text: 'Download DrinkPrime App from the link.' },
      { 
        text: 'Open the app and sign up for a new account.',
        image: 'https://placehold.co/600x400/e2e8f0/4a5568?text=Signup+Screen' 
      },
      { text: 'Enter your mobile number, Name, and City.' },
      { 
        text: 'Enter Drink Prime Referral code: ZIHCQMNY',
        image: 'https://placehold.co/600x400/e2e8f0/4a5568?text=Referral+Code+Input'
      },
      { text: 'You will get 7 days of free trial.' },
      { text: 'You will get ₹100 instant discounts on your first plan purchase.' }
    ],
    howToRefer: [
      'Click on “Refer and Earn” in the app menu.',
      'Copy your referral code and share it with your friends.',
      'You will get ₹100 on your next order per successful referral.'
    ],
    category: 'Utilities',
  },
  {
    id: 'cleartrip-2',
    title: 'Save up to ₹5000 on Flights via ClearTrip',
    shortDescription: 'Use this exclusive code to get instant discounts on domestic and international flight bookings.',
    brand: 'ClearTrip',
    code: 'FLYHIGH',
    link: 'https://www.cleartrip.com/',
    signupBonus: 'N/A',
    referralBonus: '₹1000 travel credit',
    validity: 'All Users',
    fullDescription: 'ClearTrip makes travel simple with easy flight, hotel, and train bookings. Plan your next trip and save big.',
    howToSignup: [
      { text: 'Go to the ClearTrip website or open the app.' },
      { text: 'Select your desired flight (domestic or international).' },
      { text: 'On the payment page, enter the promo code: FLYHIGH' },
      { text: 'The discount will be applied instantly to your booking total.' },
      { text: 'Complete the payment and enjoy your savings.' }
    ],
    howToRefer: [
      'Login to your ClearTrip account.',
      'Navigate to the "Refer & Earn" section.',
      'Share your unique referral link with friends.',
      'When your friend makes their first booking, you both get travel credit.'
    ],
    category: 'Travel',
  },
  {
    id: 'zerodha-3',
    title: 'Open a Free Demat Account with Zerodha',
    shortDescription: 'Join India\'s largest stock broker and start investing with zero brokerage on equity delivery.',
    brand: 'Zerodha',
    code: 'AB1234',
    link: 'https://zerodha.com/',
    signupBonus: '300 reward points',
    referralBonus: '10% of brokerage',
    validity: 'New Users Only',
    fullDescription: 'Zerodha is a pioneer of discount broking in India, offering a seamless platform for trading and investing in stocks, derivatives, and mutual funds.',
    howToSignup: [
      { text: 'Click the link to visit the Zerodha account opening page.' },
      { text: 'Enter your mobile number to begin the signup process.' },
      { text: 'During registration, you will be prompted for a referral code. Enter: AB1234' },
      { text: 'Complete the KYC process by uploading required documents.' },
      { text: 'Once your account is active, you will receive 300 reward points.' }
    ],
    howToRefer: [
      'Login to the Zerodha Console.',
      'Click on your client ID and select "Rewards & Referrals".',
      'Share your referral link with your contacts.',
      'You will earn 10% of the brokerage paid by your referrals for a lifetime.'
    ],
    category: 'Finance',
  },
  {
    id: 'swiggy-4',
    title: 'Get 50% OFF on your first 5 Swiggy orders',
    shortDescription: 'Enjoy delicious food delivered to your doorstep with a massive discount on your initial orders.',
    brand: 'Swiggy',
    code: 'WELCOME50',
    link: 'https://www.swiggy.com/',
    signupBonus: '50% off',
    referralBonus: '₹50 credits',
    validity: 'First 5 orders for new users',
    fullDescription: 'Swiggy is India\'s leading on-demand delivery platform, connecting you with a wide range of restaurants and stores in your city.',
    howToSignup: [
      { text: 'Download the Swiggy app.' },
      { text: 'Create a new account with your mobile number.' },
      { text: 'Add your favorite food to the cart.' },
      { text: 'On the checkout page, apply the coupon code: WELCOME50' },
      { text: 'Get a 50% discount (up to a certain limit) on your order.' },
      { text: 'This code can be used on your first five orders.' }
    ],
    howToRefer: [
      'Open the Swiggy app and go to your account section.',
      'Find the "Refer and Earn" option.',
      'Share your unique code with friends.',
      'When they place their first order using your code, you receive credits in your Swiggy wallet.'
    ],
    category: 'Food',
  },
];
