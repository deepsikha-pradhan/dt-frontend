import React from 'react';
import { Badge } from './ui/badge';

interface SkillTagProps {
  skill: string;
  selected?: boolean;
  onClick?: () => void;
}

export const SkillTag: React.FC<SkillTagProps> = ({ skill, selected, onClick }) => {
  return (
    <Badge
      variant={selected ? "default" : "secondary"}
      className={`px-3 py-1.5 rounded-full cursor-pointer transition-all ${
        selected 
          ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white' 
          : 'hover:bg-accent'
      }`}
      onClick={onClick}
    >
      {skill}
    </Badge>
  );
};
