import React from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Heart, MessageCircle, GitBranch, Check } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';

export const NotificationsScreen: React.FC = () => {
  const { notifications, markNotificationRead } = useApp();

  const unreadNotifications = notifications.filter(n => !n.read);
  const readNotifications = notifications.filter(n => n.read);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'match':
        return <Heart className="w-5 h-5 text-pink-500" />;
      case 'message':
        return <MessageCircle className="w-5 h-5 text-blue-500" />;
      case 'collaboration':
        return <GitBranch className="w-5 h-5 text-purple-500" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 mx-auto mb-6 flex items-center justify-center opacity-50">
            <Bell className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-2xl font-bold mb-3">No Notifications</h2>
          <p className="text-muted-foreground">
            You're all caught up! Start connecting with developers to get notifications.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto pb-20 md:pb-0">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Notifications</h1>
            <p className="text-muted-foreground">
              {unreadNotifications.length} unread notification{unreadNotifications.length !== 1 ? 's' : ''}
            </p>
          </div>
          {unreadNotifications.length > 0 && (
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                unreadNotifications.forEach(n => markNotificationRead(n.id));
              }}
            >
              <Check className="w-4 h-4 mr-2" />
              Mark all read
            </Button>
          )}
        </div>

        {/* Unread notifications */}
        {unreadNotifications.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
              New
            </h2>
            {unreadNotifications.map(notification => (
              <Card 
                key={notification.id}
                className="p-4 hover:shadow-md transition-shadow cursor-pointer bg-gradient-to-r from-purple-500/5 to-blue-500/5 border-l-4 border-l-purple-500"
                onClick={() => markNotificationRead(notification.id)}
              >
                <div className="flex gap-4">
                  {notification.avatar && (
                    <img 
                      src={notification.avatar}
                      alt=""
                      className="w-12 h-12 rounded-full flex-shrink-0"
                    />
                  )}
                  {!notification.avatar && (
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      {getNotificationIcon(notification.type)}
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold">{notification.title}</h3>
                      <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0 mt-2" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{notification.description}</p>
                    <p className="text-xs text-muted-foreground">{formatTimestamp(notification.timestamp)}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Read notifications */}
        {readNotifications.length > 0 && (
          <div className="space-y-3">
            <h2 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
              Earlier
            </h2>
            {readNotifications.map(notification => (
              <Card 
                key={notification.id}
                className="p-4 hover:shadow-md transition-shadow opacity-75"
              >
                <div className="flex gap-4">
                  {notification.avatar && (
                    <img 
                      src={notification.avatar}
                      alt=""
                      className="w-12 h-12 rounded-full flex-shrink-0"
                    />
                  )}
                  {!notification.avatar && (
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      {getNotificationIcon(notification.type)}
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold mb-1">{notification.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{notification.description}</p>
                    <p className="text-xs text-muted-foreground">{formatTimestamp(notification.timestamp)}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
