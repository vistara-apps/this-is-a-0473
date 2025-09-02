export interface User {
  userId: string;
  fid?: string;
  walletAddress?: string;
  displayName: string;
  bio: string;
  skills: string[];
  reputationScore: number;
  profileImageUrl?: string;
  location?: string;
}

export interface Gig {
  gigId: string;
  title: string;
  description: string;
  skillRequired: string[];
  location: string;
  compensation: number | 'unpaid';
  durationType: 'short-term' | 'one-time' | 'ongoing';
  postedByUserId: string;
  postedBy?: User;
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
  applicants?: User[];
}

export interface Application {
  applicationId: string;
  gigId: string;
  applicantUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  submittedAt: Date;
}

export interface Collaboration {
  collaborationId: string;
  gigId: string;
  user1Id: string;
  user2Id: string;
  status: 'active' | 'completed' | 'cancelled';
  startedAt: Date;
  completedAt?: Date;
}

export interface Endorsement {
  endorsementId: string;
  endorsedByUserId: string;
  endorsedUserId: string;
  skill: string;
  comment: string;
  createdAt: Date;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  gigId?: string;
}