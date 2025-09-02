import React from 'react';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Search, Filter, MapPin, DollarSign, Clock } from 'lucide-react';

interface GigFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedSkills: string[];
  onSkillToggle: (skill: string) => void;
  selectedLocation: string;
  onLocationChange: (location: string) => void;
  compensationType: 'all' | 'paid' | 'unpaid';
  onCompensationTypeChange: (type: 'all' | 'paid' | 'unpaid') => void;
  onClearFilters: () => void;
}

const availableSkills = [
  'React', 'Node.js', 'Python', 'UI/UX Design', 'Graphic Design', 
  'Digital Marketing', 'SEO', 'Content Writing', 'Photography', 'Branding'
];

const locations = ['All Locations', 'Downtown', 'Midtown', 'Uptown'];

export const GigFilters: React.FC<GigFiltersProps> = ({
  searchTerm,
  onSearchChange,
  selectedSkills,
  onSkillToggle,
  selectedLocation,
  onLocationChange,
  compensationType,
  onCompensationTypeChange,
  onClearFilters
}) => {
  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="heading text-lg font-semibold">
          <Filter className="w-5 h-5 inline mr-2" />
          Filters
        </h3>
        <Button variant="outline" size="sm" onClick={onClearFilters}>
          Clear All
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-4 h-4" />
        <Input
          placeholder="Search gigs..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Location Filter */}
      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">
          <MapPin className="w-4 h-4 inline mr-1" />
          Location
        </label>
        <select
          value={selectedLocation}
          onChange={(e) => onLocationChange(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      {/* Compensation Type */}
      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">
          <DollarSign className="w-4 h-4 inline mr-1" />
          Compensation
        </label>
        <div className="space-y-2">
          {(['all', 'paid', 'unpaid'] as const).map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="radio"
                name="compensation"
                value={type}
                checked={compensationType === type}
                onChange={(e) => onCompensationTypeChange(e.target.value as 'all' | 'paid' | 'unpaid')}
                className="mr-2"
              />
              <span className="text-sm capitalize">{type === 'all' ? 'All Types' : type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Skills Filter */}
      <div>
        <label className="block text-sm font-medium text-textPrimary mb-2">
          Skills
        </label>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {availableSkills.map((skill) => (
            <label key={skill} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedSkills.includes(skill)}
                onChange={() => onSkillToggle(skill)}
                className="mr-2"
              />
              <span className="text-sm">{skill}</span>
            </label>
          ))}
        </div>
      </div>
    </Card>
  );
};