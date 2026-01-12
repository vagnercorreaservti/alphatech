// Added React import to resolve namespace errors for ReactNode usage
import React from 'react';

export interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  items: string[];
  color: 'cyan' | 'pink' | 'purple' | 'blue';
}

export interface WikiItem {
  term: string;
  definition: string;
}

export interface BrandCase {
  name: string;
  description: string;
}

export interface ToolItem {
  icon: React.ReactNode;
  name: string;
  desc: string;
}

export type Theme = 'dark' | 'light' | 'cyber' | 'google';