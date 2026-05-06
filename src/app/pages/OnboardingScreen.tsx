import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card } from '../components/ui/card';
import { SkillTag } from '../components/SkillTag';

const allSkills = [
  'React', 'Vue.js', 'Angular', 'TypeScript', 'JavaScript',
  'Node.js', 'Python', 'Go', 'Rust', 'Java',
  'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Kubernetes',
  'AWS', 'Azure', 'GCP', 'GraphQL', 'REST API',
  'TensorFlow', 'PyTorch', 'Machine Learning', 'AI', 'DevOps'
];

const experienceLevels = ['Junior (0-2 years)', 'Mid-level (2-5 years)', 'Senior (5-10 years)', 'Expert (10+ years)'];

const interests = [
  '🚀 Startups',
  '🌟 Open Source',
  '🏆 Hackathons',
  '💼 Freelance',
  '🎓 Mentoring',
  '📚 Learning',
  '🤝 Networking',
  '💡 Side Projects'
];

export const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [experience, setExperience] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const totalSteps = 4;

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return name && role && bio;
      case 2:
        return selectedSkills.length >= 3;
      case 3:
        return experience;
      case 4:
        return selectedInterests.length >= 2;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      navigate('/');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-500/10 via-background to-blue-500/10">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">Step {step} of {totalSteps}</span>
            <span className="text-sm text-muted-foreground">{Math.round((step / totalSteps) * 100)}%</span>
          </div>
          <div className="h-2 bg-accent rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <Card className="p-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">Tell us about yourself</h2>
                <p className="text-muted-foreground">Let's start with the basics</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <Input 
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Role *</label>
                <Input 
                  placeholder="e.g., Full Stack Developer, Frontend Engineer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <Input 
                  placeholder="San Francisco, CA"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio *</label>
                <Textarea 
                  placeholder="Tell others about yourself, your interests, and what you're working on..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                />
                <p className="text-xs text-muted-foreground mt-1">{bio.length}/500 characters</p>
              </div>
            </div>
          )}

          {/* Step 2: Skills */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">What are your skills?</h2>
                <p className="text-muted-foreground">Select at least 3 skills you're proficient in</p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2">
                  {allSkills.map(skill => (
                    <SkillTag 
                      key={skill}
                      skill={skill}
                      selected={selectedSkills.includes(skill)}
                      onClick={() => toggleSkill(skill)}
                    />
                  ))}
                </div>
              </div>

              <div className="bg-accent/50 rounded-xl p-4">
                <p className="text-sm">
                  <strong>{selectedSkills.length} skills selected</strong>
                  {selectedSkills.length < 3 && (
                    <span className="text-muted-foreground"> (select at least {3 - selectedSkills.length} more)</span>
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Experience */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">Experience Level</h2>
                <p className="text-muted-foreground">How many years have you been coding?</p>
              </div>

              <div className="space-y-3">
                {experienceLevels.map(level => (
                  <Card 
                    key={level}
                    className={`p-4 cursor-pointer transition-all ${
                      experience === level 
                        ? 'border-purple-500 bg-gradient-to-r from-purple-500/10 to-blue-500/10' 
                        : 'hover:border-purple-500/50'
                    }`}
                    onClick={() => setExperience(level)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{level}</span>
                      {experience === level && (
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Interests */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold mb-2">What are you interested in?</h2>
                <p className="text-muted-foreground">Select at least 2 areas you're passionate about</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {interests.map(interest => (
                  <Card 
                    key={interest}
                    className={`p-4 cursor-pointer transition-all ${
                      selectedInterests.includes(interest) 
                        ? 'border-purple-500 bg-gradient-to-r from-purple-500/10 to-blue-500/10' 
                        : 'hover:border-purple-500/50'
                    }`}
                    onClick={() => toggleInterest(interest)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{interest}</span>
                      {selectedInterests.includes(interest) && (
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>

              <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl p-4">
                <p className="text-sm">
                  🎉 You're all set! Click finish to start connecting with amazing developers.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <Button 
                variant="outline"
                onClick={handleBack}
                className="flex-1"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            <Button 
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex-1 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 disabled:opacity-50"
            >
              {step === totalSteps ? 'Finish' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>

        {/* Skip option */}
        {step < totalSteps && (
          <div className="text-center mt-4">
            <button 
              onClick={() => navigate('/')}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Skip for now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
