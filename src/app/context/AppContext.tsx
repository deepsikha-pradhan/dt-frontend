import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Developer {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  skills: string[];
  experience: string;
  location: string;
  github: {
    username: string;
    repos: number;
    stars: number;
    contributions: number;
  };
  projects: {
    id: string;
    name: string;
    description: string;
    tech: string[];
  }[];
  online: boolean;
  badges?: string[];
}

interface Match {
  id: string;
  developer: Developer;
  matchedAt: Date;
  hasUnread: boolean;
}

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isCode?: boolean;
}

interface Chat {
  id: string;
  developerId: string;
  messages: Message[];
}

interface Notification {
  id: string;
  type: 'match' | 'message' | 'collaboration';
  title: string;
  description: string;
  timestamp: Date;
  read: boolean;
  avatar?: string;
}

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  currentUser: Developer | null;
  developers: Developer[];
  matches: Match[];
  chats: Chat[];
  notifications: Notification[];
  swipeRight: (developerId: string) => void;
  swipeLeft: (developerId: string) => void;
  sendMessage: (chatId: string, text: string, isCode?: boolean) => void;
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

const mockDevelopers: Developer[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Full Stack Developer',
    bio: 'Building scalable web apps with React and Node.js. Love open source and hackathons! 🚀',
    avatar: 'https://i.pravatar.cc/300?img=1',
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    experience: '5 years',
    location: 'San Francisco, CA',
    github: {
      username: 'sarahchen',
      repos: 47,
      stars: 1253,
      contributions: 2847
    },
    projects: [
      {
        id: 'p1',
        name: 'DevConnect',
        description: 'A platform for developers to collaborate',
        tech: ['React', 'Node.js', 'MongoDB']
      }
    ],
    online: true,
    badges: ['Top Contributor', 'Open Source Hero']
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    role: 'Frontend Developer',
    bio: 'UI/UX enthusiast. Making the web beautiful one component at a time ✨',
    avatar: 'https://i.pravatar.cc/300?img=12',
    skills: ['React', 'Vue.js', 'Tailwind CSS', 'Figma', 'JavaScript'],
    experience: '3 years',
    location: 'New York, NY',
    github: {
      username: 'marcusj',
      repos: 32,
      stars: 845,
      contributions: 1567
    },
    projects: [
      {
        id: 'p2',
        name: 'UI Kit Pro',
        description: 'Premium UI component library',
        tech: ['React', 'Tailwind', 'Storybook']
      }
    ],
    online: false,
    badges: ['Design Guru']
  },
  {
    id: '3',
    name: 'Priya Sharma',
    role: 'AI/ML Engineer',
    bio: 'Deep learning researcher. Building intelligent systems that matter 🤖',
    avatar: 'https://i.pravatar.cc/300?img=5',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision'],
    experience: '4 years',
    location: 'Austin, TX',
    github: {
      username: 'priyasharma',
      repos: 28,
      stars: 2134,
      contributions: 1876
    },
    projects: [
      {
        id: 'p3',
        name: 'SmartVision',
        description: 'Real-time object detection API',
        tech: ['Python', 'TensorFlow', 'FastAPI']
      }
    ],
    online: true,
    badges: ['AI Pioneer']
  },
  {
    id: '4',
    name: 'Alex Rivera',
    role: 'Backend Developer',
    bio: 'Microservices architect. Scaling systems to millions of users 📈',
    avatar: 'https://i.pravatar.cc/300?img=13',
    skills: ['Go', 'Kubernetes', 'Redis', 'gRPC', 'PostgreSQL'],
    experience: '6 years',
    location: 'Seattle, WA',
    github: {
      username: 'alexrivera',
      repos: 56,
      stars: 987,
      contributions: 3421
    },
    projects: [
      {
        id: 'p4',
        name: 'CloudScale',
        description: 'Auto-scaling infrastructure platform',
        tech: ['Go', 'Kubernetes', 'Terraform']
      }
    ],
    online: true
  },
  {
    id: '5',
    name: 'Emma Williams',
    role: 'DevOps Engineer',
    bio: 'CI/CD pipeline wizard. Automating all the things! ⚙️',
    avatar: 'https://i.pravatar.cc/300?img=9',
    skills: ['AWS', 'Docker', 'Jenkins', 'Terraform', 'Python'],
    experience: '5 years',
    location: 'Boston, MA',
    github: {
      username: 'emmaw',
      repos: 41,
      stars: 654,
      contributions: 2156
    },
    projects: [
      {
        id: 'p5',
        name: 'DeployBot',
        description: 'Automated deployment platform',
        tech: ['Python', 'AWS', 'Docker']
      }
    ],
    online: false
  }
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [developers, setDevelopers] = useState<Developer[]>(mockDevelopers);
  const [matches, setMatches] = useState<Match[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 'n1',
      type: 'match',
      title: 'New Match!',
      description: 'You matched with Sarah Chen',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      read: false,
      avatar: 'https://i.pravatar.cc/300?img=1'
    },
    {
      id: 'n2',
      type: 'message',
      title: 'New Message',
      description: 'Marcus Johnson sent you a message',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      read: false,
      avatar: 'https://i.pravatar.cc/300?img=12'
    },
    {
      id: 'n3',
      type: 'collaboration',
      title: 'Project Invite',
      description: 'Alex Rivera invited you to collaborate on CloudScale',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      read: true,
      avatar: 'https://i.pravatar.cc/300?img=13'
    }
  ]);

  const currentUser: Developer = {
    id: 'current',
    name: 'You',
    role: 'Full Stack Developer',
    bio: 'Passionate developer looking to connect and collaborate!',
    avatar: 'https://i.pravatar.cc/300?img=33',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    experience: '4 years',
    location: 'Remote',
    github: {
      username: 'yourname',
      repos: 38,
      stars: 742,
      contributions: 1892
    },
    projects: [],
    online: true
  };

  useEffect(() => {
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const swipeRight = (developerId: string) => {
    const developer = developers.find(d => d.id === developerId);
    if (developer) {
      const newMatch: Match = {
        id: `match-${Date.now()}`,
        developer,
        matchedAt: new Date(),
        hasUnread: false
      };
      setMatches(prev => [newMatch, ...prev]);
      
      // Create a new chat
      const newChat: Chat = {
        id: developerId,
        developerId,
        messages: []
      };
      setChats(prev => [...prev, newChat]);

      // Add notification
      const notification: Notification = {
        id: `n-${Date.now()}`,
        type: 'match',
        title: 'New Match! 🎉',
        description: `You matched with ${developer.name}`,
        timestamp: new Date(),
        read: false,
        avatar: developer.avatar
      };
      setNotifications(prev => [notification, ...prev]);
      
      // Remove from developers list
      setDevelopers(prev => prev.filter(d => d.id !== developerId));
    }
  };

  const swipeLeft = (developerId: string) => {
    setDevelopers(prev => prev.filter(d => d.id !== developerId));
  };

  const sendMessage = (chatId: string, text: string, isCode = false) => {
    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        return {
          ...chat,
          messages: [
            ...chat.messages,
            {
              id: `msg-${Date.now()}`,
              senderId: 'current',
              text,
              timestamp: new Date(),
              isCode
            }
          ]
        };
      }
      return chat;
    }));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        currentUser,
        developers,
        matches,
        chats,
        notifications,
        swipeRight,
        swipeLeft,
        sendMessage,
        markNotificationRead
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
