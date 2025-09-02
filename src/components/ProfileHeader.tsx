import React from 'react';
import { Card } from './ui/Card';
import { Tag } from './ui/Tag';
import { Button } from './ui/Button';
import { Avatar } from './ui/Avatar';
import { User } from '../types';
import { Star, MapPin, MessageCircle, Edit } from 'lucide-react';

interface ProfileHeaderProps {
  user: User;
  variant?: 'candidate' | 'recruiter';
  isOwnProfile?: boolean;
  onMessage?: () => void;
  onEdit?: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ 
  user, 
  variant = 'candidate', 
  isOwnProfile = false, 
  onMessage, 
  onEdit 
}) => {
  return (
    <Card variant="elevated" className="p-6">
      <div className="flex items-start space-x-6">
        <Avatar 
          src={user.profileImageUrl} 
          alt={user.displayName}
          size="lg"
          className="w-20 h-20"
        />
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="heading text-2xl font-bold text-textPrimary">
                {user.displayName}
              </h1>
              <div className="flex items-center mt-1 space-x-4">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 mr-1" />
                  <span className="font-medium text-textPrimary">
                    {user.reputationScore}
                  </span>
                  <span className="text-textSecondary ml-1">rating</span>
                </div>
                {user.location && (
                  <div className="flex items-center text-textSecondary">
                    <MapPin className="w-4 h-4 mr-1" />
                    {user.location}
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex space-x-2">
              {isOwnProfile ? (
                <Button variant="outline" size="sm" onClick={onEdit}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              ) : (
                <Button variant="primary" size="sm" onClick={onMessage}>
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
              )}
            </div>
          </div>
          
          <p className="body text-textSecondary mb-4">
            {user.bio}
          </p>
          
          <div className="space-y-2">
            <h3 className="font-medium text-textPrimary">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((skill, index) => (
                <Tag key={index} variant="skill">
                  {skill}
                </Tag>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};