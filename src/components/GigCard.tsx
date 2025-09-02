import React from 'react';
import { Card } from './ui/Card';
import { Tag } from './ui/Tag';
import { Button } from './ui/Button';
import { Avatar } from './ui/Avatar';
import { Gig } from '../types';
import { MapPin, Clock, DollarSign, Star } from 'lucide-react';

interface GigCardProps {
  gig: Gig;
  variant?: 'listed' | 'applied';
  onApply?: (gigId: string) => void;
  onViewDetails?: (gigId: string) => void;
}

export const GigCard: React.FC<GigCardProps> = ({ 
  gig, 
  variant = 'listed', 
  onApply, 
  onViewDetails 
}) => {
  const formatCompensation = (compensation: number | 'unpaid') => {
    return compensation === 'unpaid' ? 'Unpaid' : `$${compensation}`;
  };

  const formatDate = (date: Date) => {
    return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(
      Math.ceil((date.getTime() - Date.now()) / (1000 * 60 * 60 * 24)), 
      'day'
    );
  };

  return (
    <Card variant="elevated" className="p-6 hover:shadow-lg transition-shadow duration-200 animate-fade-in">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="heading text-lg font-semibold text-textPrimary mb-2">
              {gig.title}
            </h3>
            <p className="body text-textSecondary line-clamp-2">
              {gig.description}
            </p>
          </div>
          <div className="ml-4 text-right">
            <div className="flex items-center text-accent font-semibold">
              <DollarSign className="w-4 h-4 mr-1" />
              {formatCompensation(gig.compensation)}
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {gig.skillRequired.map((skill, index) => (
            <Tag key={index} variant="skill">
              {skill}
            </Tag>
          ))}
        </div>

        {/* Meta info */}
        <div className="flex items-center justify-between text-sm text-textSecondary">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {gig.location}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {gig.durationType}
            </div>
          </div>
          <span>{formatDate(gig.createdAt)}</span>
        </div>

        {/* Posted by */}
        {gig.postedBy && (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar 
                src={gig.postedBy.profileImageUrl} 
                alt={gig.postedBy.displayName}
                size="sm"
              />
              <div>
                <p className="font-medium text-textPrimary">
                  {gig.postedBy.displayName}
                </p>
                <div className="flex items-center">
                  <Star className="w-3 h-3 text-yellow-400 mr-1" />
                  <span className="text-sm text-textSecondary">
                    {gig.postedBy.reputationScore}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => onViewDetails?.(gig.gigId)}
              >
                Details
              </Button>
              {variant === 'listed' && (
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => onApply?.(gig.gigId)}
                >
                  Apply
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};