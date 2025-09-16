export interface SignupStep {
  text: string;
  image?: string;
}

export interface Coupon {
  id: string;
  title: string;
  shortDescription: string;
  brand: string;
  code: string;
  link: string;
  signupBonus: string;
  referralBonus: string;
  validity: string;
  fullDescription: string;
  howToSignup: SignupStep[];
  howToRefer: string[];
  category: 'Travel' | 'Finance' | 'Food' | 'Utilities';
}
