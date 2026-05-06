import React, { useState } from 'react';
import { Briefcase, Users, Clock, Star, GitBranch, Search } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { SkillTag } from '../components/SkillTag';

interface Project {
  id: string;
  name: string;
  description: string;
  owner: string;
  ownerAvatar: string;
  tech: string[];
  lookingFor: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  type: 'Open Source' | 'Startup' | 'Hackathon' | 'Side Project';
  members: number;
  maxMembers: number;
  status: 'Active' | 'Recruiting' | 'Full';
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'DevConnect Platform',
    description: 'Building a next-gen platform for developers to collaborate on open-source projects. Looking for passionate contributors!',
    owner: 'Sarah Chen',
    ownerAvatar: 'https://i.pravatar.cc/300?img=1',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    lookingFor: ['Frontend Dev', 'Backend Dev'],
    difficulty: 'Intermediate',
    type: 'Open Source',
    members: 5,
    maxMembers: 8,
    status: 'Recruiting'
  },
  {
    id: '2',
    name: 'AI Code Review Bot',
    description: 'Machine learning bot that automatically reviews pull requests and suggests improvements.',
    owner: 'Priya Sharma',
    ownerAvatar: 'https://i.pravatar.cc/300?img=5',
    tech: ['Python', 'TensorFlow', 'FastAPI', 'GitHub API'],
    lookingFor: ['ML Engineer', 'DevOps'],
    difficulty: 'Advanced',
    type: 'Open Source',
    members: 3,
    maxMembers: 5,
    status: 'Active'
  },
  {
    id: '3',
    name: 'Real-time Collab IDE',
    description: 'Visual Studio Code extension for real-time collaborative coding sessions.',
    owner: 'Marcus Johnson',
    ownerAvatar: 'https://i.pravatar.cc/300?img=12',
    tech: ['TypeScript', 'WebSockets', 'VS Code API'],
    lookingFor: ['Frontend Dev', 'UX Designer'],
    difficulty: 'Intermediate',
    type: 'Side Project',
    members: 2,
    maxMembers: 4,
    status: 'Recruiting'
  },
  {
    id: '4',
    name: 'CloudScale Infrastructure',
    description: 'Auto-scaling kubernetes platform for microservices. Seeking backend and DevOps experts.',
    owner: 'Alex Rivera',
    ownerAvatar: 'https://i.pravatar.cc/300?img=13',
    tech: ['Go', 'Kubernetes', 'Terraform', 'AWS'],
    lookingFor: ['Backend Dev', 'DevOps', 'SRE'],
    difficulty: 'Advanced',
    type: 'Startup',
    members: 6,
    maxMembers: 10,
    status: 'Recruiting'
  },
  {
    id: '5',
    name: 'Hackathon Starter Kit',
    description: 'Comprehensive boilerplate for quick hackathon project setup with auth, DB, and deployment ready.',
    owner: 'Emma Williams',
    ownerAvatar: 'https://i.pravatar.cc/300?img=9',
    tech: ['Next.js', 'Prisma', 'tRPC', 'Vercel'],
    lookingFor: ['Full Stack Dev'],
    difficulty: 'Beginner',
    type: 'Hackathon',
    members: 4,
    maxMembers: 6,
    status: 'Active'
  }
];

export const ProjectsScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesType = !selectedType || project.type === selectedType;
    
    return matchesSearch && matchesType;
  });

  const difficultyColors = {
    'Beginner': 'text-green-500 bg-green-500/10 border-green-500/20',
    'Intermediate': 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
    'Advanced': 'text-red-500 bg-red-500/10 border-red-500/20'
  };

  const statusColors = {
    'Active': 'bg-blue-500',
    'Recruiting': 'bg-green-500',
    'Full': 'bg-gray-500'
  };

  return (
    <div className="h-full overflow-auto pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Project Collaboration</h1>
            <p className="text-muted-foreground">Find exciting projects looking for contributors</p>
          </div>

          {/* Search */}
          <div className="flex gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Type filters */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {['Open Source', 'Startup', 'Hackathon', 'Side Project'].map(type => (
              <Button
                key={type}
                variant={selectedType === type ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedType(selectedType === type ? null : type)}
                className={selectedType === type ? 'bg-gradient-to-r from-purple-500 to-blue-500' : ''}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured banner */}
        <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20 p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
              <Star className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold mb-1">Find Your Co-founder Mode</h3>
              <p className="text-sm text-muted-foreground">
                Looking to start something big? Enable co-founder mode to match with entrepreneurs and technical partners.
              </p>
            </div>
            <Button variant="outline">Enable</Button>
          </div>
        </Card>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map(project => (
            <Card key={project.id} className="p-6 hover:shadow-lg transition-shadow">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-lg">{project.name}</h3>
                    <div className={`w-2 h-2 rounded-full ${statusColors[project.status]}`} />
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                </div>
              </div>

              {/* Owner */}
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
                <img 
                  src={project.ownerAvatar}
                  alt={project.owner}
                  className="w-8 h-8 rounded-full"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium">{project.owner}</p>
                  <p className="text-xs text-muted-foreground">Project Owner</p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {project.type}
                </Badge>
              </div>

              {/* Tech stack */}
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">Tech Stack</p>
                <div className="flex flex-wrap gap-1">
                  {project.tech.map(tech => (
                    <SkillTag key={tech} skill={tech} />
                  ))}
                </div>
              </div>

              {/* Looking for */}
              <div className="mb-4">
                <p className="text-sm font-medium mb-2">Looking For</p>
                <div className="flex flex-wrap gap-2">
                  {project.lookingFor.map(role => (
                    <Badge 
                      key={role}
                      className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 text-purple-500"
                    >
                      <Users className="w-3 h-3 mr-1" />
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Meta info */}
              <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {project.members}/{project.maxMembers} members
                </div>
                <Badge variant="outline" className={difficultyColors[project.difficulty]}>
                  {project.difficulty}
                </Badge>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  Learn More
                </Button>
                <Button className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
                  <GitBranch className="w-4 h-4 mr-2" />
                  Request to Join
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <Briefcase className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">No projects found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};
