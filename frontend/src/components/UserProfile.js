import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  User, 
  Settings, 
  LogOut, 
  Plus,
  Crown,
  Calendar,
  Target,
  CheckSquare,
  Timer
} from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useToast } from '../hooks/use-toast';

const UserProfile = () => {
  const { currentUser, userData, createUser, logoutUser } = useUser();
  const { toast } = useToast();
  const [isCreateUserOpen, setIsCreateUserOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    email: ''
  });

  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }

    createUser(newUser);
    setNewUser({ name: '', email: '' });
    setIsCreateUserOpen(false);
    
    toast({
      title: "Account Created!",
      description: `Welcome ${newUser.name}! Your productivity journey begins now.`,
    });
  };

  const handleLogout = () => {
    logoutUser();
    toast({
      title: "Logged Out",
      description: "You've been logged out successfully.",
    });
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getUserLevel = () => {
    const totalActivity = userData.stats.tasksCompleted + userData.stats.pomodoroSessions + userData.habits.length;
    if (totalActivity >= 100) return { level: 'Pro', color: 'bg-purple-500', icon: Crown };
    if (totalActivity >= 50) return { level: 'Advanced', color: 'bg-blue-500', icon: Target };
    if (totalActivity >= 20) return { level: 'Intermediate', color: 'bg-green-500', icon: CheckSquare };
    return { level: 'Beginner', color: 'bg-gray-500', icon: User };
  };

  const userLevel = getUserLevel();
  const LevelIcon = userLevel.icon;

  return (
    <div className="space-y-6">
      {/* User Info Card */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="text-lg font-bold bg-primary text-primary-foreground">
                  {getInitials(currentUser?.name || 'GU')}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-xl">{currentUser?.name || 'Guest User'}</CardTitle>
                <CardDescription className="text-sm">{currentUser?.email || 'guest@productivity.hub'}</CardDescription>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge className={`${userLevel.color} hover:${userLevel.color} text-white`}>
                    <LevelIcon className="h-3 w-3 mr-1" />
                    {userLevel.level}
                  </Badge>
                  <Badge variant="outline">
                    Member since {new Date(currentUser?.createdAt || Date.now()).toLocaleDateString()}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <Dialog open={isCreateUserOpen} onOpenChange={setIsCreateUserOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    New Account
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Account</DialogTitle>
                    <DialogDescription>Create a personalized productivity account</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="user-name">Full Name</Label>
                      <Input
                        id="user-name"
                        placeholder="Enter your full name"
                        value={newUser.name}
                        onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="user-email">Email Address</Label>
                      <Input
                        id="user-email"
                        type="email"
                        placeholder="Enter your email"
                        value={newUser.email}
                        onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                    <Button onClick={handleCreateUser} className="w-full">
                      Create Account
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Activity Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <CheckSquare className="h-8 w-8 text-green-500" />
            </div>
            <div className="text-2xl font-bold">{userData.stats.tasksCompleted}</div>
            <div className="text-sm text-muted-foreground">Tasks Completed</div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Timer className="h-8 w-8 text-red-500" />
            </div>
            <div className="text-2xl font-bold">{userData.stats.pomodoroSessions}</div>
            <div className="text-sm text-muted-foreground">Focus Sessions</div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Target className="h-8 w-8 text-blue-500" />
            </div>
            <div className="text-2xl font-bold">{userData.habits.length}</div>
            <div className="text-sm text-muted-foreground">Active Habits</div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="flex items-center justify-center mb-2">
              <Calendar className="h-8 w-8 text-purple-500" />
            </div>
            <div className="text-2xl font-bold">{userData.events.length}</div>
            <div className="text-sm text-muted-foreground">Scheduled Events</div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Account Statistics</CardTitle>
          <CardDescription>Your productivity journey at a glance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Total Timers Created</span>
                <span className="text-sm font-bold">{userData.timers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Notes & Ideas</span>
                <span className="text-sm font-bold">{userData.notes.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Current Streak</span>
                <span className="text-sm font-bold">{userData.stats.streak} days</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Focus Time Today</span>
                <span className="text-sm font-bold">{Math.floor(userData.stats.focusTimeToday / 60)}h {userData.stats.focusTimeToday % 60}m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Habit Completion</span>
                <span className="text-sm font-bold">{userData.stats.habitsCompleted}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Account Level</span>
                <Badge className={`${userLevel.color} hover:${userLevel.color} text-white text-xs`}>
                  {userLevel.level}
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserProfile;