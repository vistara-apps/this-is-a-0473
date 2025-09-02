import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input, Textarea } from './ui/Input';
import { Tag } from './ui/Tag';
import { X, Plus } from 'lucide-react';

interface CreateGigFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (gigData: any) => void;
}

export const CreateGigForm: React.FC<CreateGigFormProps> = ({
  isOpen,
  onClose,
  onSubmit
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skillRequired: [] as string[],
    location: 'Downtown',
    compensation: '',
    durationType: 'short-term' as 'short-term' | 'one-time' | 'ongoing'
  });
  const [newSkill, setNewSkill] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const gigData = {
      ...formData,
      compensation: formData.compensation === '' ? 'unpaid' : parseFloat(formData.compensation)
    };
    onSubmit(gigData);
    onClose();
    setFormData({
      title: '',
      description: '',
      skillRequired: [],
      location: 'Downtown',
      compensation: '',
      durationType: 'short-term'
    });
  };

  const addSkill = () => {
    if (newSkill.trim() && !formData.skillRequired.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skillRequired: [...prev.skillRequired, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skillRequired: prev.skillRequired.filter(s => s !== skill)
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card variant="elevated" className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="heading text-xl font-semibold">Post a New Gig</h2>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Gig Title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="e.g., Build a Simple Landing Page"
              required
            />

            <Textarea
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe what you need help with..."
              required
            />

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Required Skills
              </label>
              <div className="flex space-x-2 mb-3">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Add a skill..."
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                />
                <Button type="button" variant="outline" onClick={addSkill}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skillRequired.map((skill) => (
                  <div key={skill} className="flex items-center">
                    <Tag variant="skill" className="pr-1">
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="ml-1 text-blue-600 hover:text-blue-800"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Tag>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Location
                </label>
                <select
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="Downtown">Downtown</option>
                  <option value="Midtown">Midtown</option>
                  <option value="Uptown">Uptown</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Duration Type
                </label>
                <select
                  value={formData.durationType}
                  onChange={(e) => setFormData(prev => ({ ...prev, durationType: e.target.value as any }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="one-time">One-time</option>
                  <option value="short-term">Short-term</option>
                  <option value="ongoing">Ongoing</option>
                </select>
              </div>
            </div>

            <Input
              label="Compensation ($)"
              type="number"
              value={formData.compensation}
              onChange={(e) => setFormData(prev => ({ ...prev, compensation: e.target.value }))}
              placeholder="Leave empty for unpaid"
              min="0"
              step="0.01"
            />

            <div className="flex space-x-4 pt-4">
              <Button type="submit" variant="primary" className="flex-1">
                Post Gig
              </Button>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
};