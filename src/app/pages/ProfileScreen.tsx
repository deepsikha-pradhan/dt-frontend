import React from 'react';
import { useParams, Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { ArrowLeft, MapPin, Briefcase, Github, Star, MessageCircle, Heart, ExternalLink } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { SkillTag } from '../components/SkillTag';
import { Badge } from '../components/ui/badge';

export const ProfileScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { developers, matches, swipeRight } = useApp();

  // Check if it's a match or a regular developer
  const match = matches.find(m => m.developer.id === id);
  const developer = match?.developer || developers.find(d => d.id === id);

  if (!developer) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Developer not found</h2>
          <Button asChild>
            <Link to="/discover">Back to Discover</Link>
          </Button>
        </div>
      </div>
    );
  }

  const isMatched = !!match;

  return (
    <div className="h-full overflow-auto pb-20 md:pb-0">
      {/* Header with back button */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border px-4 py-3 flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link to={isMatched ? '/matches' : '/discover'}>
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <h2 className="font-semibold">Profile</h2>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Hero section */}
        <div className="relative">
          <div className="h-64 md:h-80 overflow-hidden">
            <img 
              src={developer.avatar} 
              alt={developer.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
          </div>

          {developer.online && (
            <div className="absolute top-6 right-6 bg-green-500 text-white px-3 py-1.5 rounded-full text-sm flex items-center gap-2 shadow-lg">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              Online
            </div>
          )}
        </div>

        {/* Main content */}
        <div className="px-6 -mt-12 relative z-10 pb-12">
          <Card className="p-6 shadow-xl">
            {/* Basic info */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">{developer.name}</h1>
              <p className="text-xl text-muted-foreground mb-4">{developer.role}</p>
              
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {developer.location}
                </div>
                <div className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  {developer.experience} experience
                </div>
                <a 
                  href={`https://github.com/${developer.github.username}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  <Github className="w-4 h-4" />
                  @{developer.github.username}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                {isMatched ? (
                  <>
                    <Button 
                      className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                      asChild
                    >
                      <Link to={`/chat/${developer.id}`}>
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Send Message
                      </Link>
                    </Button>
                    <Button variant="outline">
                      <Star className="w-4 h-4 mr-2" />
                      Favorite
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                      onClick={() => swipeRight(developer.id)}
                    >
                      <Heart className="w-4 h-4 mr-2 fill-current" />
                      Connect
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Bio */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">About</h3>
              <p className="text-muted-foreground leading-relaxed">{developer.bio}</p>
            </div>

            {/* Skills */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Skills & Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {developer.skills.map(skill => (
                  <SkillTag key={skill} skill={skill} />
                ))}
              </div>
            </div>

            {/* Badges */}
            {developer.badges && developer.badges.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Achievements</h3>
                <div className="flex flex-wrap gap-3">
                  {developer.badges.map(badge => (
                    <div 
                      key={badge}
                      className="bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20 text-orange-500 px-4 py-2 rounded-xl flex items-center gap-2"
                    >
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-medium">{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* GitHub Stats */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">GitHub Statistics</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-accent/50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-purple-500 mb-1">
                    {developer.github.repos}
                  </div>
                  <div className="text-sm text-muted-foreground">Repositories</div>
                </div>
                <div className="bg-accent/50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-blue-500 mb-1">
                    {developer.github.stars}
                  </div>
                  <div className="text-sm text-muted-foreground">Stars</div>
                </div>
                <div className="bg-accent/50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-green-500 mb-1">
                    {developer.github.contributions}
                  </div>
                  <div className="text-sm text-muted-foreground">Contributions</div>
                </div>
              </div>
            </div>

            {/* Projects */}
            {developer.projects && developer.projects.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Featured Projects</h3>
                <div className="space-y-3">
                  {developer.projects.map(project => (
                    <Card key={project.id} className="p-4 hover:shadow-md transition-shadow">
                      <h4 className="font-semibold mb-2">{project.name}</h4>
                      <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map(tech => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
