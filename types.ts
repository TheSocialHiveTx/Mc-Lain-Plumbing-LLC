// Import React to provide the React namespace for types like React.ReactNode
import React from 'react';

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}