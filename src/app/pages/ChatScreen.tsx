import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Phone, Video, MoreVertical, Send, Code, Paperclip, Smile } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';

export const ChatScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { matches, chats, sendMessage } = useApp();
  const [message, setMessage] = useState('');
  const [isCodeMode, setIsCodeMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const match = matches.find(m => m.developer.id === id);
  const chat = chats.find(c => c.id === id);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages]);

  if (!match || !chat) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Chat not found</h2>
          <Button asChild>
            <Link to="/matches">Back to Matches</Link>
          </Button>
        </div>
      </div>
    );
  }

  const developer = match.developer;

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage(id!, message, isCodeMode);
      setMessage('');
      setIsCodeMode(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild className="md:hidden">
          <Link to="/matches">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>

        <img 
          src={developer.avatar} 
          alt={developer.name}
          className="w-10 h-10 rounded-full"
        />
        
        <div className="flex-1">
          <h2 className="font-semibold">{developer.name}</h2>
          <p className="text-sm text-muted-foreground">
            {developer.online ? (
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Active now
              </span>
            ) : (
              'Offline'
            )}
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="ghost" size="icon">
            <Phone className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Video className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/50">
        {/* Match notification */}
        <div className="text-center py-4">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-full px-4 py-2 text-sm">
            <span>🎉</span>
            <span>You matched with {developer.name} on {new Date(match.matchedAt).toLocaleDateString()}</span>
          </div>
        </div>

        {chat.messages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">No messages yet. Say hi! 👋</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setMessage("Hey! Great to connect with you!")}
              >
                👋 Say Hi
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setMessage("Love your projects! Want to collaborate?")}
              >
                🤝 Collaborate
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setMessage("What are you working on?")}
              >
                💬 Start Chat
              </Button>
            </div>
          </div>
        )}

        {chat.messages.map((msg) => {
          const isSent = msg.senderId === 'current';
          return (
            <div 
              key={msg.id}
              className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
            >
              {!isSent && (
                <img 
                  src={developer.avatar}
                  alt={developer.name}
                  className="w-8 h-8 rounded-full mr-2"
                />
              )}
              
              <div className={`max-w-[70%] ${isSent ? 'order-1' : ''}`}>
                <div 
                  className={`rounded-2xl px-4 py-2 ${
                    msg.isCode
                      ? 'bg-card border border-border font-mono text-sm'
                      : isSent
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                      : 'bg-card'
                  }`}
                >
                  {msg.isCode && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2 pb-2 border-b border-border">
                      <Code className="w-3 h-3" />
                      Code Snippet
                    </div>
                  )}
                  <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                </div>
                <p className={`text-xs text-muted-foreground mt-1 ${isSent ? 'text-right' : ''}`}>
                  {new Date(msg.timestamp).toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
          );
        })}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-card border-t border-border p-4">
        {isCodeMode && (
          <div className="mb-2 flex items-center gap-2 text-sm text-purple-500">
            <Code className="w-4 h-4" />
            Code snippet mode
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsCodeMode(false)}
              className="ml-auto h-6 text-xs"
            >
              Cancel
            </Button>
          </div>
        )}
        
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsCodeMode(!isCodeMode)}
            className={isCodeMode ? 'text-purple-500' : ''}
          >
            <Code className="w-5 h-5" />
          </Button>
          
          {isCodeMode ? (
            <Textarea 
              placeholder="Paste your code here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 min-h-[80px] font-mono text-sm resize-none"
            />
          ) : (
            <Input 
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1"
            />
          )}
          
          <Button 
            size="icon"
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
