import React, { useState, useMemo } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { GigCard } from './components/GigCard';
import { ProfileHeader } from './components/ProfileHeader';
import { GigFilters } from './components/GigFilters';
import { ChatWindow } from './components/ChatWindow';
import { CreateGigForm } from './components/CreateGigForm';
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';
import { mockUsers, mockGigs } from './data/mockData';
import { usePaymentContext } from './hooks/usePaymentContext';
import { Gig, User, Message } from './types';
import { Plus, Users, MessageCircle, TrendingUp, Star } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<'gigs' | 'profile' | 'messages'>('gigs');
  const [selectedUser] = useState<User>(mockUsers[0]); // Current user
  const [gigs, setGigs] = useState<Gig[]>(mockGigs);
  const [isCreateGigOpen, setIsCreateGigOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatRecipient, setChatRecipient] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [appliedGigs, setAppliedGigs] = useState<Set<string>>(new Set());
  const [paidFeatures, setPaidFeatures] = useState(false);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [compensationType, setCompensationType] = useState<'all' | 'paid' | 'unpaid'>('all');

  const { createSession } = usePaymentContext();

  // Filtered gigs
  const filteredGigs = useMemo(() => {
    return gigs.filter(gig => {
      const matchesSearch = gig.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           gig.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesSkills = selectedSkills.length === 0 ||
                           selectedSkills.some(skill => gig.skillRequired.includes(skill));
      
      const matchesLocation = selectedLocation === 'All Locations' ||
                             gig.location === selectedLocation;
      
      const matchesCompensation = compensationType === 'all' ||
                                 (compensationType === 'paid' && gig.compensation !== 'unpaid') ||
                                 (compensationType === 'unpaid' && gig.compensation === 'unpaid');

      return matchesSearch && matchesSkills && matchesLocation && matchesCompensation;
    });
  }, [gigs, searchTerm, selectedSkills, selectedLocation, compensationType]);

  const handleApplyGig = async (gigId: string) => {
    try {
      await createSession("$0.005"); // Small fee for applying
      setAppliedGigs(prev => new Set([...prev, gigId]));
      alert('Application submitted successfully!');
    } catch (error) {
      alert('Please connect your wallet to apply for gigs.');
    }
  };

  const handleCreateGig = async (gigData: any) => {
    try {
      await createSession("$0.01"); // Small fee for posting
      const newGig: Gig = {
        gigId: Date.now().toString(),
        ...gigData,
        postedByUserId: selectedUser.userId,
        postedBy: selectedUser,
        status: 'open' as const,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setGigs(prev => [newGig, ...prev]);
      alert('Gig posted successfully!');
    } catch (error) {
      alert('Please connect your wallet to post gigs.');
    }
  };

  const handleStartChat = (user: User) => {
    setChatRecipient(user);
    setIsChatOpen(true);
  };

  const handleSendMessage = (content: string) => {
    if (chatRecipient) {
      const newMessage: Message = {
        id: Date.now().toString(),
        senderId: 'current-user',
        receiverId: chatRecipient.userId,
        content,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, newMessage]);
    }
  };

  const handleToggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedSkills([]);
    setSelectedLocation('All Locations');
    setCompensationType('all');
  };

  const handleUpgradeToPremium = async () => {
    try {
      await createSession("$0.10"); // Premium features
      setPaidFeatures(true);
      alert('Premium features unlocked!');
    } catch (error) {
      alert('Please connect your wallet to upgrade.');
    }
  };

  const stats = {
    totalGigs: gigs.length,
    activeUsers: mockUsers.length,
    completedGigs: gigs.filter(g => g.status === 'completed').length,
    averageRating: 4.8
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div>
                <h1 className="heading text-2xl font-bold text-primary">LocalConnect</h1>
                <p className="caption text-textSecondary">Your neighborhood hub for skills, gigs, and collaboration</p>
              </div>
              
              <nav className="hidden md:flex space-x-6">
                <button
                  onClick={() => setCurrentView('gigs')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === 'gigs' 
                      ? 'bg-primary text-white' 
                      : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  Gig Board
                </button>
                <button
                  onClick={() => setCurrentView('profile')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === 'profile' 
                      ? 'bg-primary text-white' 
                      : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  Profile
                </button>
                <button
                  onClick={() => setCurrentView('messages')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === 'messages' 
                      ? 'bg-primary text-white' 
                      : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  Messages
                </button>
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <ConnectButton />
              <Button
                variant="primary"
                onClick={() => setIsCreateGigOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Post Gig
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="bg-surface border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex items-center justify-center space-x-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm">
                <strong>{stats.totalGigs}</strong> Active Gigs
              </span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-sm">
                <strong>{stats.activeUsers}</strong> Members
              </span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <MessageCircle className="w-4 h-4 text-primary" />
              <span className="text-sm">
                <strong>{stats.completedGigs}</strong> Completed
              </span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">
                <strong>{stats.averageRating}</strong> Avg Rating
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentView === 'gigs' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <GigFilters
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedSkills={selectedSkills}
                onSkillToggle={handleToggleSkill}
                selectedLocation={selectedLocation}
                onLocationChange={setSelectedLocation}
                compensationType={compensationType}
                onCompensationTypeChange={setCompensationType}
                onClearFilters={handleClearFilters}
              />
              
              {/* Premium Upgrade */}
              {!paidFeatures && (
                <Card variant="elevated" className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-accent/10">
                  <h3 className="font-semibold mb-2">Upgrade to Premium</h3>
                  <p className="text-sm text-textSecondary mb-3">
                    Get priority listings, advanced analytics, and verified badges.
                  </p>
                  <Button variant="primary" size="sm" onClick={handleUpgradeToPremium}>
                    Upgrade ($0.10)
                  </Button>
                </Card>
              )}
            </div>

            {/* Gigs List */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <h2 className="heading text-xl font-semibold">
                  Available Gigs ({filteredGigs.length})
                </h2>
              </div>

              <div className="space-y-6">
                {filteredGigs.map((gig) => (
                  <GigCard
                    key={gig.gigId}
                    gig={gig}
                    variant={appliedGigs.has(gig.gigId) ? 'applied' : 'listed'}
                    onApply={handleApplyGig}
                    onViewDetails={(gigId) => console.log('View details:', gigId)}
                  />
                ))}
                
                {filteredGigs.length === 0 && (
                  <Card className="p-8 text-center">
                    <p className="text-textSecondary">
                      No gigs match your current filters. Try adjusting your search criteria.
                    </p>
                  </Card>
                )}
              </div>
            </div>
          </div>
        )}

        {currentView === 'profile' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <ProfileHeader 
              user={selectedUser}
              isOwnProfile={true}
              onEdit={() => console.log('Edit profile')}
            />
            
            {/* My Posted Gigs */}
            <Card className="p-6">
              <h3 className="heading text-lg font-semibold mb-4">My Posted Gigs</h3>
              <div className="space-y-4">
                {gigs.filter(g => g.postedByUserId === selectedUser.userId).slice(0, 3).map(gig => (
                  <GigCard 
                    key={gig.gigId} 
                    gig={gig} 
                    onViewDetails={(gigId) => console.log('View details:', gigId)}
                  />
                ))}
              </div>
            </Card>
          </div>
        )}

        {currentView === 'messages' && (
          <div className="max-w-4xl mx-auto">
            <Card className="p-6">
              <h2 className="heading text-xl font-semibold mb-6">Messages</h2>
              <div className="space-y-4">
                {mockUsers.filter(u => u.userId !== selectedUser.userId).map(user => (
                  <div 
                    key={user.userId}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => handleStartChat(user)}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="font-medium">{user.displayName}</span>
                      <span className="text-sm text-textSecondary">Active</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </main>

      {/* Modals and Overlays */}
      <CreateGigForm
        isOpen={isCreateGigOpen}
        onClose={() => setIsCreateGigOpen(false)}
        onSubmit={handleCreateGig}
      />

      {chatRecipient && (
        <ChatWindow
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          recipient={chatRecipient}
          messages={messages.filter(m => 
            (m.senderId === 'current-user' && m.receiverId === chatRecipient.userId) ||
            (m.senderId === chatRecipient.userId && m.receiverId === 'current-user')
          )}
          onSendMessage={handleSendMessage}
        />
      )}
    </div>
  );
}

export default App;