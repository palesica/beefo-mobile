import { Entity } from './common';

export interface UserBasic extends Entity {
  avatarUrl: string;
  firstname: string;
  lastname: string;
}

export interface User extends UserBasic {
  email: string;
  password: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Author extends UserBasic {
  persona: string;
  tone?: 'friendly' | 'formal' | 'sarcastic' | 'philosophical';
  styleHints?: string[];
};