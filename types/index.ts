// client/types/index.ts

export interface User {
  _id: string;
  email: string;
  // Add other user fields if they exist in your DB/API response
}

export interface Post {
  _id: string;
  title: string;
  slug: string;
  content: string;
  isPublished: boolean;
  createdAt: string; // Date string returned from MongoDB
  
  // The 'author' field is populated by NestJS with only the _id and email.
  author: {
    _id: string;
    email: string;
  };
}