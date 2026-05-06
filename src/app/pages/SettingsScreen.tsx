import React from 'react';
import { useApp } from '../context/AppContext';
import { Moon, Sun, User, Bell, Lock, HelpCircle, LogOut, Github, Mail, MapPin, Briefcase, Edit } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Switch } from '../components/ui/switch';
import { Separator } from '../components/ui/separator';
import { SkillTag } from '../components/SkillTag';

export const SettingsScreen: React.FC = () => {
  const { theme, toggleTheme, currentUser } = useApp();

  if (!currentUser) return null;

  return (
    <div className="h-full overflow-auto pb-20 md:pb-0">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Settings & Profile</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        {/* Profile Card */}
        <Card className="p-6">
          <div className="flex items-start gap-6">
            <div className="relative">
              <img 
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-24 h-24 rounded-full"
              />
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-4 border-card" />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold">{currentUser.name}</h2>
                <Button variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
              <p className="text-muted-foreground mb-4">{currentUser.role}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {currentUser.location}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="w-4 h-4" />
                  {currentUser.experience} experience
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Github className="w-4 h-4" />
                  @{currentUser.github.username}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  you@example.com
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          <div>
            <h3 className="font-semibold mb-3">Bio</h3>
            <p className="text-muted-foreground mb-4">{currentUser.bio}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {currentUser.skills.map(skill => (
                <SkillTag key={skill} skill={skill} />
              ))}
              <Button variant="outline" size="sm" className="rounded-full">
                + Add Skill
              </Button>
            </div>
          </div>
        </Card>

        {/* Appearance */}
        <Card className="p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Sun className="w-5 h-5" />
            Appearance
          </h2>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Dark Mode</p>
              <p className="text-sm text-muted-foreground">Toggle dark/light theme</p>
            </div>
            <div className="flex items-center gap-3">
              <Sun className={`w-4 h-4 ${theme === 'light' ? 'text-yellow-500' : 'text-muted-foreground'}`} />
              <Switch 
                checked={theme === 'dark'}
                onCheckedChange={toggleTheme}
              />
              <Moon className={`w-4 h-4 ${theme === 'dark' ? 'text-purple-500' : 'text-muted-foreground'}`} />
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">New Matches</p>
                <p className="text-sm text-muted-foreground">Get notified when you match with someone</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Messages</p>
                <p className="text-sm text-muted-foreground">Get notified of new messages</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Project Invites</p>
                <p className="text-sm text-muted-foreground">Get notified of collaboration requests</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </Card>

        {/* Privacy & Security */}
        <Card className="p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Privacy & Security
          </h2>
          
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              Change Password
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Two-Factor Authentication
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Blocked Users
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Privacy Settings
            </Button>
          </div>
        </Card>

        {/* Account */}
        <Card className="p-6">
          <h2 className="font-semibold mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Account
          </h2>
          
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <HelpCircle className="w-4 h-4 mr-2" />
              Help & Support
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Terms of Service
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Privacy Policy
            </Button>
            <Separator />
            <Button variant="destructive" className="w-full justify-start">
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
          </div>
        </Card>

        {/* Stats */}
        <Card className="p-6 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/20">
          <h2 className="font-semibold mb-4">Your Stats</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-500">{currentUser.github.repos}</div>
              <div className="text-sm text-muted-foreground">Repositories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500">{currentUser.github.stars}</div>
              <div className="text-sm text-muted-foreground">Stars</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500">{currentUser.github.contributions}</div>
              <div className="text-sm text-muted-foreground">Contributions</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
