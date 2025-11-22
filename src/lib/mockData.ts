export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  goalAmount: number;
  raisedAmount: number;
  ownerId: string;
  ownerName: string;
  imageUrl?: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export const mockProjects: Project[] = [
  {
    id: "1",
    title: "Smart Campus Navigation App",
    description: "An AI-powered mobile app that helps students navigate the campus, find empty study spaces, and locate their friends in real-time.",
    category: "Technology",
    goalAmount: 5000,
    raisedAmount: 3250,
    ownerId: "user1",
    ownerName: "Sarah Johnson",
    imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "2",
    title: "Eco-Friendly Water Bottle Initiative",
    description: "Creating biodegradable, affordable water bottles from plant-based materials to reduce plastic waste on campus.",
    category: "Environment",
    goalAmount: 3000,
    raisedAmount: 2800,
    ownerId: "user2",
    ownerName: "Michael Chen",
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "3",
    title: "Mental Health Support Chatbot",
    description: "A 24/7 AI chatbot providing mental health resources, stress management techniques, and crisis intervention for students.",
    category: "Health",
    goalAmount: 4500,
    raisedAmount: 1200,
    ownerId: "user3",
    ownerName: "Emily Rodriguez",
    imageUrl: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=800&q=80",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "4",
    title: "Student-Run Food Delivery Co-op",
    description: "A cooperative platform where students can order affordable meals from campus kitchens, with delivery by student workers.",
    category: "Business",
    goalAmount: 6000,
    raisedAmount: 4500,
    ownerId: "user4",
    ownerName: "David Kim",
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "5",
    title: "Renewable Energy Lab Equipment",
    description: "Funding for solar panels and wind turbines to teach students about renewable energy through hands-on experiments.",
    category: "Education",
    goalAmount: 8000,
    raisedAmount: 2400,
    ownerId: "user5",
    ownerName: "Priya Patel",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "6",
    title: "Campus Art Installation Project",
    description: "Interactive murals and sculptures around campus created by student artists to inspire creativity and community.",
    category: "Arts",
    goalAmount: 2500,
    raisedAmount: 1900,
    ownerId: "user6",
    ownerName: "Alex Thompson",
    imageUrl: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const categories = [
  "Technology",
  "Environment",
  "Health",
  "Business",
  "Education",
  "Arts",
  "Social Impact",
  "Sports",
];
