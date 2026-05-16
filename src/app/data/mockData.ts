export interface Story {
  id: string;
  username: string;
  avatar: string;
  isViewed: boolean;
}

export interface Post {
  id: string;
  username: string;
  avatar: string;
  image: string;
  likes: number;
  isLiked: boolean;
  caption: string;
  comments: number;
  timeAgo: string;
}

export interface User {
  username: string;
  avatar: string;
  name: string;
  bio: string;
  posts: number;
  followers: number;
  following: number;
  isFollowing: boolean;
}

export const stories: Story[] = [
  {
    id: '1',
    username: 'alex_photo',
    avatar: 'https://images.unsplash.com/photo-1722718827199-bb595ab51a0b?w=150&h=150&fit=crop',
    isViewed: false,
  },
  {
    id: '2',
    username: 'emma_travels',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    isViewed: false,
  },
  {
    id: '3',
    username: 'john_fitness',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    isViewed: true,
  },
  {
    id: '4',
    username: 'sara_food',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    isViewed: false,
  },
  {
    id: '5',
    username: 'mike_urban',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    isViewed: true,
  },
  {
    id: '6',
    username: 'lisa_art',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    isViewed: false,
  },
];

export const posts: Post[] = [
  {
    id: '1',
    username: 'alex_photo',
    avatar: 'https://images.unsplash.com/photo-1722718827199-bb595ab51a0b?w=150&h=150&fit=crop',
    image: 'https://images.unsplash.com/photo-1600257729950-13a634d32697?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBtb3VudGFpbnN8ZW58MXx8fHwxNzc0NDc1ODEyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 1243,
    isLiked: false,
    caption: 'Lost in the mountains 🏔️ #nature #adventure',
    comments: 89,
    timeAgo: '2 hours ago',
  },
  {
    id: '2',
    username: 'sara_food',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    image: 'https://images.unsplash.com/photo-1669743267803-03f1de4b89ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHklMjByZXN0YXVyYW50fGVufDF8fHx8MTc3NDQ4Nzk4NHww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 892,
    isLiked: true,
    caption: 'Best pasta in town! 🍝 #foodie #italian',
    comments: 45,
    timeAgo: '5 hours ago',
  },
  {
    id: '3',
    username: 'mike_urban',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    image: 'https://images.unsplash.com/photo-1723479813298-e1a50fea7458?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGNpdHklMjBzdHJlZXR8ZW58MXx8fHwxNzc0NTE0OTY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 2156,
    isLiked: false,
    caption: 'City lights never disappoint ✨ #urban #photography',
    comments: 134,
    timeAgo: '8 hours ago',
  },
  {
    id: '4',
    username: 'emma_travels',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    image: 'https://images.unsplash.com/photo-1598399929533-847def01aa41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBiZWFjaCUyMG9jZWFufGVufDF8fHx8MTc3NDUwODQyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 3421,
    isLiked: true,
    caption: 'Golden hour at the beach 🌅 #sunset #travel',
    comments: 201,
    timeAgo: '12 hours ago',
  },
  {
    id: '5',
    username: 'john_fitness',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    image: 'https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29ya291dCUyMGd5bXxlbnwxfHx8fDE3NzQ0NzA4NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 987,
    isLiked: false,
    caption: 'No pain, no gain 💪 #fitness #motivation',
    comments: 67,
    timeAgo: '1 day ago',
  },
  {
    id: '6',
    username: 'lisa_art',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    image: 'https://images.unsplash.com/photo-1551733344-950f2af8bbef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsaWZlc3R5bGUlMjBtaW5pbWFsfGVufDF8fHx8MTc3NDUwMzc3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    likes: 654,
    isLiked: false,
    caption: 'Morning vibes ☕ #coffee #minimal',
    comments: 34,
    timeAgo: '1 day ago',
  },
];

export const exploreImages = [
  'https://images.unsplash.com/photo-1512438925562-6b0f35961d77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZHZlbnR1cmUlMjBleHBsb3JlcnxlbnwxfHx8fDE3NzQ0ODMxODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1600257729950-13a634d32697?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1669743267803-03f1de4b89ff?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1723479813298-e1a50fea7458?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1598399929533-847def01aa41?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1551733344-950f2af8bbef?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1722718827199-bb595ab51a0b?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
];

export const currentUser: User = {
  username: 'johndoe',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
  name: 'Your Name',
  bio: '✨ Living my best life | 📸 Content Creator | 🌍 Traveler',
  posts: 126,
  followers: 12500,
  following: 834,
  isFollowing: false,
};

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow';
  username: string;
  avatar: string;
  text: string;
  timeAgo: string;
  postImage?: string;
}

export const notifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    username: 'emma_travels',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    text: 'liked your post',
    timeAgo: '5m',
    postImage: 'https://images.unsplash.com/photo-1600257729950-13a634d32697?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    type: 'follow',
    username: 'john_fitness',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    text: 'started following you',
    timeAgo: '15m',
  },
  {
    id: '3',
    type: 'comment',
    username: 'sara_food',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    text: 'commented: "Amazing shot! 🔥"',
    timeAgo: '1h',
    postImage: 'https://images.unsplash.com/photo-1669743267803-03f1de4b89ff?w=100&h=100&fit=crop',
  },
  {
    id: '4',
    type: 'like',
    username: 'mike_urban',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    text: 'liked your post',
    timeAgo: '2h',
    postImage: 'https://images.unsplash.com/photo-1723479813298-e1a50fea7458?w=100&h=100&fit=crop',
  },
  {
    id: '5',
    type: 'follow',
    username: 'lisa_art',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
    text: 'started following you',
    timeAgo: '3h',
  },
];