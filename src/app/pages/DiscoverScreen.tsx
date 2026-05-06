import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Github, Heart, MessageCircle, TrendingUp, Filter } from 'lucide-react';
import { SkillTag } from '../components/SkillTag';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Link } from 'react-router';

export const DiscoverScreen: React.FC = () => {
  const { developers, swipeRight } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const allSkills = Array.from(new Set(developers.flatMap(d => d.skills)));

  const filteredDevelopers = developers.filter(dev => {
    const matchesSearch = dev.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dev.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dev.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesSkills = selectedSkills.length === 0 || 
                         selectedSkills.some(skill => dev.skills.includes(skill));
    
    return matchesSearch && matchesSkills;
  });

  const toggleSkillFilter = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  return (
    <div className="h-full overflow-auto pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Discover Developers</h1>
              <p className="text-muted-foreground">Browse and connect with talented developers</p>
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          {/* Search */}
          <Input 
            placeholder="Search by name, role, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md"
          />

          {/* Skill filters */}
          <div>
            <p className="text-sm font-medium mb-2">Filter by skills:</p>
            <div className="flex flex-wrap gap-2">
              {allSkills.slice(0, 10).map(skill => (
                <SkillTag 
                  key={skill} 
                  skill={skill}
                  selected={selectedSkills.includes(skill)}
                  onClick={() => toggleSkillFilter(skill)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Trending section */}
        <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl p-6 border border-purple-500/20">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            <h2 className="text-xl font-semibold">Trending This Week</h2>
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {['AI/ML', 'Web3', 'React', 'DevOps', 'Rust'].map(trend => (
              <Badge 
                key={trend}
                variant="secondary" 
                className="bg-card hover:bg-accent cursor-pointer whitespace-nowrap"
              >
                #{trend}
              </Badge>
            ))}
          </div>
        </div>

        {/* Developer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDevelopers.map((developer) => (
            <Card key={developer.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={developer.avatar} 
                  alt={developer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
                
                {developer.online && (
                  <div className="absolute top-3 right-3 bg-green-500 w-3 h-3 rounded-full border-2 border-white" />
                )}

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-bold text-lg">{developer.name}</h3>
                  <p className="text-sm opacity-90">{developer.role}</p>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">{developer.bio}</p>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {developer.location}
                </div>

                <div className="flex flex-wrap gap-1">
                  {developer.skills.slice(0, 3).map(skill => (
                    <SkillTag key={skill} skill={skill} />
                  ))}
                  {developer.skills.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{developer.skills.length - 3} more
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-border">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Github className="w-4 h-4" />
                    {developer.github.repos} repos
                  </div>
                  <div className="text-sm text-muted-foreground">•</div>
                  <div className="text-sm text-muted-foreground">
                    ⭐ {developer.github.stars}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="flex-1"
                    asChild
                  >
                    <Link to={`/profile/${developer.id}`}>
                      View Profile
                    </Link>
                  </Button>
                  <Button 
                    size="sm"
                    onClick={() => swipeRight(developer.id)}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                  >
                    <Heart className="w-4 h-4 mr-1" />
                    Connect
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredDevelopers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No developers found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};
