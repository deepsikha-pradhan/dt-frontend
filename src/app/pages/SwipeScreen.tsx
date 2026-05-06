import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'motion/react';
import { useApp } from '../context/AppContext';
import { X, Heart, Star, MapPin, Github, Briefcase } from 'lucide-react';
import { SkillTag } from '../components/SkillTag';
import { Button } from '../components/ui/button';

export const SwipeScreen: React.FC = () => {
  const { developers, swipeRight, swipeLeft } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentDeveloper = developers[currentIndex];

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  
  // Swipe indicators
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      if (info.offset.x > 0) {
        handleSwipeRight();
      } else {
        handleSwipeLeft();
      }
    }
  };

  const handleSwipeRight = () => {
    if (currentDeveloper) {
      swipeRight(currentDeveloper.id);
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleSwipeLeft = () => {
    if (currentDeveloper) {
      swipeLeft(currentDeveloper.id);
      setCurrentIndex(prev => prev + 1);
    }
  };

  if (!currentDeveloper) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="text-center max-w-md px-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 mx-auto mb-6 flex items-center justify-center">
            <Heart className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl mb-3">No More Developers</h2>
          <p className="text-muted-foreground mb-6">
            You've seen all available developers. Check back later for more matches!
          </p>
          <Button className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
            Browse Projects Instead
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-8">
      <div className="relative w-full max-w-md">
        {/* Card stack preview */}
        {developers[currentIndex + 1] && (
          <div className="absolute inset-0 bg-card rounded-2xl shadow-lg scale-95 -z-10 opacity-50" />
        )}
        
        {/* Main swipeable card */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          style={{ x, rotate, opacity }}
          onDragEnd={handleDragEnd}
          className="relative bg-card rounded-2xl shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing"
        >
          {/* Swipe indicators */}
          <motion.div 
            style={{ opacity: likeOpacity }}
            className="absolute top-8 right-8 z-10 border-4 border-green-500 text-green-500 px-6 py-3 rounded-xl font-bold text-2xl rotate-12"
          >
            LIKE
          </motion.div>
          <motion.div 
            style={{ opacity: nopeOpacity }}
            className="absolute top-8 left-8 z-10 border-4 border-red-500 text-red-500 px-6 py-3 rounded-xl font-bold text-2xl -rotate-12"
          >
            NOPE
          </motion.div>

          {/* Profile Image */}
          <div className="relative h-96 overflow-hidden">
            <img 
              src={currentDeveloper.avatar} 
              alt={currentDeveloper.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
            
            {/* Online status */}
            {currentDeveloper.online && (
              <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                Online
              </div>
            )}

            {/* Bottom info overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-3xl font-bold mb-1">{currentDeveloper.name}</h2>
              <p className="text-lg opacity-90 mb-2">{currentDeveloper.role}</p>
              <div className="flex items-center gap-4 text-sm opacity-80">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {currentDeveloper.location}
                </div>
                <div className="flex items-center gap-1">
                  <Briefcase className="w-4 h-4" />
                  {currentDeveloper.experience}
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-6 space-y-4">
            {/* Bio */}
            <div>
              <h3 className="font-semibold mb-2">About</h3>
              <p className="text-muted-foreground">{currentDeveloper.bio}</p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="font-semibold mb-3">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {currentDeveloper.skills.map((skill) => (
                  <SkillTag key={skill} skill={skill} />
                ))}
              </div>
            </div>

            {/* GitHub Stats */}
            <div className="bg-accent/50 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Github className="w-5 h-5" />
                <h3 className="font-semibold">GitHub Stats</h3>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-500">{currentDeveloper.github.repos}</p>
                  <p className="text-xs text-muted-foreground">Repositories</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-500">{currentDeveloper.github.stars}</p>
                  <p className="text-xs text-muted-foreground">Stars</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-500">{currentDeveloper.github.contributions}</p>
                  <p className="text-xs text-muted-foreground">Contributions</p>
                </div>
              </div>
            </div>

            {/* Badges */}
            {currentDeveloper.badges && currentDeveloper.badges.length > 0 && (
              <div>
                <h3 className="font-semibold mb-3">Achievements</h3>
                <div className="flex flex-wrap gap-2">
                  {currentDeveloper.badges.map((badge) => (
                    <div 
                      key={badge}
                      className="bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20 text-orange-500 px-3 py-1 rounded-full text-sm flex items-center gap-1"
                    >
                      <Star className="w-3 h-3 fill-current" />
                      {badge}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Action buttons */}
        <div className="flex justify-center gap-6 mt-8">
          <Button
            size="lg"
            variant="outline"
            onClick={handleSwipeLeft}
            className="w-16 h-16 rounded-full border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all"
          >
            <X className="w-8 h-8" />
          </Button>
          
          <Button
            size="lg"
            onClick={handleSwipeRight}
            className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 shadow-lg shadow-purple-500/50 transition-all"
          >
            <Heart className="w-10 h-10 fill-current" />
          </Button>
        </div>
      </div>
    </div>
  );
};