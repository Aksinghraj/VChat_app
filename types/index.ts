export interface User {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  status?: string;
}

export interface Chat {
  id: string;
  user: User;
  lastMessage: string;
  timestamp: Date;
  unread: number;
  isPinned?: boolean;
  isGroup?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'image' | 'audio' | 'file';
}

export interface Moment {
  id: string;
  user: User;
  content: string;
  images?: string[];
  timestamp: Date;
  likes: number;
  comments: number;
  isLiked?: boolean;
}

export interface MiniProgram {
  id: string;
  name: string;
  icon: string;
  category: string;
  description: string;
  rating: number;
  downloads: number;
}

export interface LocalBusiness {
  id: string;
  name: string;
  category: string;
  image: string;
  rating: number;
  distance: string;
  description: string;
  address: string;
}

export interface Transaction {
  id: string;
  type: 'sent' | 'received' | 'payment';
  amount: number;
  recipient?: string;
  description: string;
  timestamp: Date;
  status: 'success' | 'pending' | 'failed';
}

export interface WalletBalance {
  main: number;
  rewards: number;
  currency: string;
}
