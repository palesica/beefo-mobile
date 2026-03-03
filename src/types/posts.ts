import { Entity } from './common';
import { Author } from './users';


export interface PostBasic extends Entity {
  content: string;
  createdAt: string;
  i18n?: Record<string, string>;
};

export interface Post extends PostBasic {
  author: Author;
  type: 'provocative' | 'question' | 'statement';
};

export interface Reply extends Post {
  repliesCount: number;
};

export interface Comment extends PostBasic {
  authorId: string;
}

export interface PostWithComments extends Post {
  comments: Comment[];
};

export interface CheckCommentResponse {
  isCorrect: boolean;
  explanation: string[];
  suggestedVersion: string;
};