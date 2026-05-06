import React from 'react';
import { useApp } from '../context/AppContext';
import { MessageCircle, Video, Phone, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { SkillTag } from '../components/SkillTag';
import { Link } from 'react-router';

export const MatchesScreen: React.FC = () => {
  const { matches } = useApp();

  if (matches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 mx-auto mb-6 flex items-center justify-center opacity-50">
            <MessageCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-3">No Matches Yet</h2>
          <p className="text-muted-foreground mb-6">
            Start swiping to find developers you'd like to connect with!
          </p>
          <Button asChild className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
            <Link to="/">Start Swiping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Your Matches</h1>
          <p className="text-muted-foreground">
            {matches.length} {matches.length === 1 ? 'developer' : 'developers'} you've connected with
          </p>
        </div>

        {/* Matches grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((match) => {
            const dev = match.developer;
            return (
              <Card key={match.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={dev.avatar} 
                      alt={dev.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70" />
                    
                    {dev.online && (
                      <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                        Online
                      </div>
                    )}

                    {match.hasUnread && (
                      <div className="absolute top-3 left-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-2 py-1 rounded-full text-xs">
                        New message
                      </div>
                    )}

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="font-bold text-xl mb-1">{dev.name}</h3>
                      <p className="text-sm opacity-90 mb-2">{dev.role}</p>
                      <div className="flex items-center gap-1 text-xs opacity-80">
                        <MapPin className="w-3 h-3" />
                        {dev.location}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">{dev.bio}</p>

                  <div className="flex flex-wrap gap-1">
                    {dev.skills.slice(0, 4).map(skill => (
                      <SkillTag key={skill} skill={skill} />
                    ))}
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Matched {new Date(match.matchedAt).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      asChild
                    >
                      <Link to={`/profile/${dev.id}`}>
                        Profile
                      </Link>
                    </Button>
                    <Button 
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                      asChild
                    >
                      <Link to={`/chat/${dev.id}`}>
                        <MessageCircle className="w-4 h-4 mr-1" />
                        Chat
                      </Link>
                    </Button>
                  </div>

                  {/* Quick actions */}
                  <div className="flex gap-2 pt-2 border-t border-border">
                    <Button size="sm" variant="ghost" className="flex-1 text-xs">
                      <Phone className="w-3 h-3 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" variant="ghost" className="flex-1 text-xs">
                      <Video className="w-3 h-3 mr-1" />
                      Video
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
