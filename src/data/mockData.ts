import { User, Gig } from '../types';

export const mockUsers: User[] = [
  {
    userId: '1',
    displayName: 'Alex Chen',
    bio: 'Full-stack developer with 5 years experience. Love helping with web projects!',
    skills: ['React', 'Node.js', 'Python', 'UI/UX Design'],
    reputationScore: 4.8,
    location: 'Downtown',
    profileImageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  },
  {
    userId: '2',
    displayName: 'Sarah Johnson',
    bio: 'Graphic designer and illustrator. Available for creative projects and consultations.',
    skills: ['Graphic Design', 'Illustration', 'Branding', 'Photography'],
    reputationScore: 4.9,
    location: 'Midtown',
    profileImageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b5e5?w=150&h=150&fit=crop&crop=face'
  },
  {
    userId: '3',
    displayName: 'Mike Rodriguez',
    bio: 'Digital marketing specialist. Can help with SEO, content strategy, and social media.',
    skills: ['Digital Marketing', 'SEO', 'Content Writing', 'Social Media'],
    reputationScore: 4.7,
    location: 'Uptown',
    profileImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  }
];

export const mockGigs: Gig[] = [
  {
    gigId: '1',
    title: 'Build a Simple Landing Page',
    description: 'Need a responsive landing page for my small business. Clean design, mobile-friendly, with contact form.',
    skillRequired: ['React', 'CSS', 'HTML'],
    location: 'Downtown',
    compensation: 150,
    durationType: 'short-term',
    postedByUserId: '2',
    postedBy: mockUsers[1],
    status: 'open',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    gigId: '2',
    title: 'Logo Design for Coffee Shop',
    description: 'Looking for a creative logo design for my new coffee shop. Modern, warm, and inviting style preferred.',
    skillRequired: ['Graphic Design', 'Branding'],
    location: 'Midtown',
    compensation: 200,
    durationType: 'one-time',
    postedByUserId: '3',
    postedBy: mockUsers[2],
    status: 'open',
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14')
  },
  {
    gigId: '3',
    title: 'Social Media Content Strategy',
    description: 'Help me develop a 3-month content strategy for my Instagram and LinkedIn. Including post ideas and scheduling.',
    skillRequired: ['Social Media', 'Content Writing', 'Digital Marketing'],
    location: 'Uptown',
    compensation: 300,
    durationType: 'short-term',
    postedByUserId: '1',
    postedBy: mockUsers[0],
    status: 'open',
    createdAt: new Date('2024-01-13'),
    updatedAt: new Date('2024-01-13')
  },
  {
    gigId: '4',
    title: 'Python Script for Data Processing',
    description: 'Need a Python script to process CSV files and generate reports. Should handle large datasets efficiently.',
    skillRequired: ['Python', 'Data Analysis'],
    location: 'Downtown',
    compensation: 'unpaid',
    durationType: 'one-time',
    postedByUserId: '2',
    postedBy: mockUsers[1],
    status: 'open',
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12')
  },
  {
    gigId: '5',
    title: 'Website SEO Optimization',
    description: 'Looking for someone to optimize my existing website for better search engine rankings. On-page and technical SEO.',
    skillRequired: ['SEO', 'Digital Marketing'],
    location: 'Midtown',
    compensation: 250,
    durationType: 'ongoing',
    postedByUserId: '1',
    postedBy: mockUsers[0],
    status: 'open',
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11')
  }
];