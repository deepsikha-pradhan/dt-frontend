import React from 'react';
import { Link } from 'react-router';
import { Code, Heart, MessageCircle, Users, Zap, Github, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export const WelcomeScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500/10 via-background to-blue-500/10">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="flex items-center justify-between mb-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              DevTinder
            </h1>
          </div>
          <Button variant="outline" asChild>
            <Link to="/login">Sign In</Link>
          </Button>
        </header>

        {/* Hero */}
        <div className="max-w-6xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-full px-4 py-2 mb-8">
            <Zap className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium">Where developers connect & collaborate</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Swipe Right on Your<br />
            <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              Next Collaborator
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            The Tinder for developers. Match with talented developers, collaborate on projects, 
            and build amazing things together.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-lg h-14 px-8"
              asChild
            >
              <Link to="/login">
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg h-14 px-8"
              asChild
            >
              <Link to="/login">
                <Github className="w-5 h-5 mr-2" />
                Sign up with GitHub
              </Link>
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Swipe & Match</h3>
            <p className="text-muted-foreground">
              Discover developers based on skills, interests, and experience. Swipe right to connect!
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Real-time Chat</h3>
            <p className="text-muted-foreground">
              Chat with matches, share code snippets, and discuss projects in real-time.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Collaborate</h3>
            <p className="text-muted-foreground">
              Find co-founders, join hackathons, contribute to open source, and build together.
            </p>
          </Card>
        </div>

        {/* Stats */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20 p-8">
            <div className="grid grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-purple-500 mb-2">10K+</div>
                <div className="text-sm text-muted-foreground">Active Developers</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-blue-500 mb-2">50K+</div>
                <div className="text-sm text-muted-foreground">Matches Made</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-500 mb-2">1K+</div>
                <div className="text-sm text-muted-foreground">Projects Created</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Footer CTA */}
        <div className="text-center mt-20">
          <h3 className="text-3xl font-bold mb-4">Ready to connect?</h3>
          <p className="text-muted-foreground mb-8">Join thousands of developers already collaborating</p>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-lg h-14 px-8"
            asChild
          >
            <Link to="/login">
              Create Your Profile
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
