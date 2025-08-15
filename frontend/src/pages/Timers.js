import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Switch } from '../components/ui/switch';
import { Slider } from '../components/ui/slider';
import { 
  Play, 
  Pause, 
  Square, 
  RotateCcw, 
  Plus,
  Timer,
  Clock,
  Target,
  Trash2,
  Volume2,
  VolumeX,
  Zap,
  Coffee,
  Brain,
  Activity,
  BarChart3,
  Settings
} from 'lucide-react';
import { mockTimers } from '../data/mockData';
import { useUser } from '../contexts/UserContext';
import { useToast } from '../hooks/use-toast';

const Timers = () => {
  const { userData, addTimer, updateTimer, deleteTimer: removeTimer } = useUser();
  const [timers, setTimers] = useState(userData.timers);
  const [activeTimers, setActiveTimers] = useState(new Set());
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [volume, setVolume] = useState([0.5]);
  const [autoStartBreaks, setAutoStartBreaks] = useState(true);
  const { toast } = useToast();
  const audioRef = useRef(null);
  const tickRef = useRef(null);

  // Timer creation form
  const [newTimer, setNewTimer] = useState({
    name: '',
    type: 'pomodoro',
    duration: 25,
    customMinutes: 25,
    customSeconds: 0
  });

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [timerStats, setTimerStats] = useState({
    pomodorosToday: 0,
    totalFocusTime: 0,
    averageSession: 0,
    streak: 3
  });

  // Presets for quick timer creation
  const timerPresets = [
    { name: 'Pomodoro Work', type: 'pomodoro', duration: 25 * 60, icon: Target },
    { name: 'Short Break', type: 'countdown', duration: 5 * 60, icon: Coffee },
    { name: 'Long Break', type: 'countdown', duration: 15 * 60, icon: Brain },
    { name: 'Deep Work', type: 'countdown', duration: 90 * 60, icon: Zap },
    { name: 'Quick Task', type: 'countdown', duration: 10 * 60, icon: Activity },
    { name: 'Meeting Timer', type: 'countdown', duration: 30 * 60, icon: Clock }
  ];

  // Sound effects
  useEffect(() => {
    audioRef.current = new Audio();
    tickRef.current = new Audio();
    // You can add actual sound files here
    audioRef.current.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmMcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmQcBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFA==';
    tickRef.current.src = 'data:audio/wav;base64,UklGRlAGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSwGAAA=';
  }, []);

  // Enhanced timer update logic with better accuracy
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prevTimers => 
        prevTimers.map(timer => {
          if (timer.isActive && !timer.isPaused) {
            let newTimeRemaining;
            
            if (timer.type === 'stopwatch') {
              newTimeRemaining = timer.timeRemaining + 1;
            } else {
              newTimeRemaining = timer.timeRemaining - 1;
              
              // Play tick sound for last 10 seconds
              if (newTimeRemaining <= 10 && newTimeRemaining > 0 && soundEnabled) {
                tickRef.current.volume = volume[0] * 0.3;
                tickRef.current.play().catch(() => {});
              }
              
              // Timer completed
              if (newTimeRemaining <= 0) {
                if (soundEnabled) {
                  audioRef.current.volume = volume[0];
                  audioRef.current.play().catch(() => {});
                }
                
                // Show completion notification
                if (Notification.permission === 'granted') {
                  new Notification(`${timer.name} completed!`, {
                    body: `Your ${timer.type} timer has finished.`,
                    icon: '/favicon.ico'
                  });
                }
                
                toast({
                  title: "Timer Completed! 🎉",
                  description: `${timer.name} has finished. Great work!`,
                });
                
                // Update stats
                if (timer.type === 'pomodoro') {
                  setTimerStats(prev => ({
                    ...prev,
                    pomodorosToday: prev.pomodorosToday + 1,
                    totalFocusTime: prev.totalFocusTime + (timer.duration / 60),
                    streak: prev.streak + 1
                  }));
                  
                  // Auto-start break if enabled
                  if (autoStartBreaks) {
                    const breakTimer = {
                      id: Date.now().toString(),
                      name: 'Break Time',
                      type: 'countdown',
                      duration: 5 * 60,
                      timeRemaining: 5 * 60,
                      isActive: false,
                      isPaused: false,
                      createdAt: new Date().toISOString()
                    };
                    setTimers(prev => [...prev, breakTimer]);
                  }
                }
                
                return { ...timer, timeRemaining: 0, isActive: false };
              }
            }
            
            return { ...timer, timeRemaining: newTimeRemaining };
          }
          return timer;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [toast, soundEnabled, volume, autoStartBreaks]);

  // Request notification permission
  useEffect(() => {
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = (id) => {
    setTimers(prev => 
      prev.map(timer => 
        timer.id === id 
          ? { ...timer, isActive: true, isPaused: false }
          : timer
      )
    );
    setActiveTimers(prev => new Set([...prev, id]));
    toast({
      title: "Timer Started ⏰",
      description: "Stay focused and productive!",
    });
  };

  const pauseTimer = (id) => {
    setTimers(prev => 
      prev.map(timer => 
        timer.id === id 
          ? { ...timer, isPaused: !timer.isPaused }
          : timer
      )
    );
  };

  const stopTimer = (id) => {
    setTimers(prev => 
      prev.map(timer => 
        timer.id === id 
          ? { ...timer, isActive: false, isPaused: false, timeRemaining: timer.type === 'stopwatch' ? 0 : timer.duration }
          : timer
      )
    );
    setActiveTimers(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const resetTimer = (id) => {
    setTimers(prev => 
      prev.map(timer => 
        timer.id === id 
          ? { ...timer, timeRemaining: timer.type === 'stopwatch' ? 0 : timer.duration, isActive: false, isPaused: false }
          : timer
      )
    );
  };

  const deleteTimer = (id) => {
    setTimers(prev => prev.filter(timer => timer.id !== id));
    removeTimer(id); // Remove from user context
    setActiveTimers(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const createTimerFromPreset = (preset) => {
    const timer = {
      id: Date.now().toString(),
      name: preset.name,
      type: preset.type,
      duration: preset.duration,
      timeRemaining: preset.type === 'stopwatch' ? 0 : preset.duration,
      isActive: false,
      isPaused: false,
      createdAt: new Date().toISOString()
    };

    setTimers(prev => [...prev, timer]);
    addTimer(timer); // Save to user context
    toast({
      title: "Timer Created",
      description: `${timer.name} is ready to start!`,
    });
  };

  const createCustomTimer = () => {
    let duration;
    if (newTimer.type === 'pomodoro') {
      duration = 25 * 60;
    } else if (newTimer.type === 'custom') {
      duration = (newTimer.customMinutes * 60) + newTimer.customSeconds;
    } else {
      duration = newTimer.duration * 60;
    }
    
    const timer = {
      id: Date.now().toString(),
      name: newTimer.name || `${newTimer.type.charAt(0).toUpperCase() + newTimer.type.slice(1)} Timer`,
      type: newTimer.type === 'custom' ? 'countdown' : newTimer.type,
      duration: newTimer.type === 'stopwatch' ? 0 : duration,
      timeRemaining: newTimer.type === 'stopwatch' ? 0 : duration,
      isActive: false,
      isPaused: false,
      createdAt: new Date().toISOString()
    };

    setTimers(prev => [...prev, timer]);
    addTimer(timer); // Save to user context
    setNewTimer({ name: '', type: 'pomodoro', duration: 25, customMinutes: 25, customSeconds: 0 });
    setIsCreateDialogOpen(false);
    
    toast({
      title: "Custom Timer Created",
      description: `${timer.name} has been added.`,
    });
  };

  const getTimerIcon = (type) => {
    switch (type) {
      case 'pomodoro': return <Target className="h-5 w-5" />;
      case 'countdown': return <Timer className="h-5 w-5" />;
      case 'stopwatch': return <Clock className="h-5 w-5" />;
      default: return <Timer className="h-5 w-5" />;
    }
  };

  const getProgress = (timer) => {
    if (timer.type === 'stopwatch') return 0;
    return ((timer.duration - timer.timeRemaining) / timer.duration) * 100;
  };

  const getTimerColor = (timer) => {
    if (timer.timeRemaining <= 10 && timer.timeRemaining > 0 && timer.type !== 'stopwatch') {
      return 'ring-red-500 border-red-500';
    }
    if (timer.isActive && !timer.isPaused) {
      return 'ring-2 ring-primary border-primary';
    }
    return '';
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Header with Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Enhanced Timers</h1>
          <p className="text-muted-foreground">Advanced timer system with focus tracking</p>
        </div>
        <div className="flex items-center space-x-4">
          <Card className="px-4 py-2">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{timerStats.pomodorosToday} pomodoros today</span>
            </div>
          </Card>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>New Timer</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Custom Timer</DialogTitle>
                <DialogDescription>Set up a personalized timer for your workflow</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="timer-name">Timer Name</Label>
                  <Input
                    id="timer-name"
                    placeholder="My custom timer"
                    value={newTimer.name}
                    onChange={(e) => setNewTimer(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="timer-type">Timer Type</Label>
                  <Select value={newTimer.type} onValueChange={(value) => setNewTimer(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pomodoro">Pomodoro (25 min)</SelectItem>
                      <SelectItem value="countdown">Countdown</SelectItem>
                      <SelectItem value="stopwatch">Stopwatch</SelectItem>
                      <SelectItem value="custom">Custom Duration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {newTimer.type === 'countdown' && (
                  <div>
                    <Label htmlFor="duration">Duration (minutes)</Label>
                    <Input
                      id="duration"
                      type="number"
                      min="1"
                      max="999"
                      value={newTimer.duration}
                      onChange={(e) => setNewTimer(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
                    />
                  </div>
                )}
                {newTimer.type === 'custom' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="custom-minutes">Minutes</Label>
                      <Input
                        id="custom-minutes"
                        type="number"
                        min="0"
                        max="999"
                        value={newTimer.customMinutes}
                        onChange={(e) => setNewTimer(prev => ({ ...prev, customMinutes: parseInt(e.target.value) || 0 }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="custom-seconds">Seconds</Label>
                      <Input
                        id="custom-seconds"
                        type="number"
                        min="0"
                        max="59"
                        value={newTimer.customSeconds}
                        onChange={(e) => setNewTimer(prev => ({ ...prev, customSeconds: parseInt(e.target.value) || 0 }))}
                      />
                    </div>
                  </div>
                )}
                <Button onClick={createCustomTimer} className="w-full">
                  Create Timer
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Timer Stats Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Focus</p>
                <p className="text-2xl font-bold">{Math.floor(timerStats.totalFocusTime)}m</p>
              </div>
              <Clock className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Timers</p>
                <p className="text-2xl font-bold">{activeTimers.size}</p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Streak</p>
                <p className="text-2xl font-bold">{timerStats.streak}</p>
              </div>
              <Zap className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pomodoros</p>
                <p className="text-2xl font-bold">{timerStats.pomodorosToday}</p>
              </div>
              <Target className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Timer Settings */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Timer Settings</h3>
            <Settings className="h-4 w-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            <div className="flex items-center space-x-2">
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <Label htmlFor="sound-toggle">Sound Notifications</Label>
              <Switch
                id="sound-toggle"
                checked={soundEnabled}
                onCheckedChange={setSoundEnabled}
              />
            </div>
            <div className="space-y-2">
              <Label>Volume: {Math.round(volume[0] * 100)}%</Label>
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={1}
                step={0.1}
                className="w-full"
                disabled={!soundEnabled}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Coffee className="h-4 w-4" />
              <Label htmlFor="auto-breaks">Auto-start breaks</Label>
              <Switch
                id="auto-breaks"
                checked={autoStartBreaks}
                onCheckedChange={setAutoStartBreaks}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Timer Presets */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Start Presets</CardTitle>
          <CardDescription>Start common timers with one click</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {timerPresets.map((preset, index) => {
              const IconComponent = preset.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="h-20 flex flex-col space-y-2 hover:scale-105 transition-transform duration-200"
                  onClick={() => createTimerFromPreset(preset)}
                >
                  <IconComponent className="h-6 w-6" />
                  <span className="text-xs text-center">{preset.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {Math.floor(preset.duration / 60)}m
                  </span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Active Timers Summary */}
      {activeTimers.size > 0 && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-primary flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Focus Session Active</span>
            </CardTitle>
            <CardDescription>{activeTimers.size} timer(s) currently running - Stay focused!</CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Timers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {timers.map((timer) => (
          <Card key={timer.id} className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg transform hover:scale-105 ${getTimerColor(timer)}`}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  {getTimerIcon(timer.type)}
                  <span>{timer.name}</span>
                </CardTitle>
                <Badge variant={timer.isActive ? 'default' : 'secondary'} className="animate-pulse">
                  {timer.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Enhanced Time Display */}
              <div className="text-center">
                <div className={`text-4xl font-bold font-mono ${
                  timer.timeRemaining <= 10 && timer.timeRemaining > 0 && timer.type !== 'stopwatch' 
                    ? 'text-red-500 animate-pulse' 
                    : ''
                }`}>
                  {timer.type === 'stopwatch' 
                    ? formatTime(timer.timeRemaining)
                    : formatTime(timer.timeRemaining)
                  }
                </div>
                {timer.type !== 'stopwatch' && (
                  <div className="w-full bg-secondary rounded-full h-3 mt-2 overflow-hidden">
                    <div 
                      className={`h-3 rounded-full transition-all duration-1000 ${
                        timer.timeRemaining <= 10 && timer.timeRemaining > 0 
                          ? 'bg-red-500' 
                          : 'bg-primary'
                      }`}
                      style={{ width: `${getProgress(timer)}%` }}
                    ></div>
                  </div>
                )}
              </div>

              {/* Enhanced Status */}
              <div className="flex justify-center">
                {timer.isActive && !timer.isPaused && (
                  <Badge className="bg-green-500 hover:bg-green-600 animate-pulse">
                    <Activity className="h-3 w-3 mr-1" />
                    Running
                  </Badge>
                )}
                {timer.isActive && timer.isPaused && (
                  <Badge variant="outline" className="border-yellow-500 text-yellow-600">
                    <Pause className="h-3 w-3 mr-1" />
                    Paused
                  </Badge>
                )}
                {!timer.isActive && timer.timeRemaining === 0 && timer.type !== 'stopwatch' && (
                  <Badge className="bg-blue-500 hover:bg-blue-600">
                    ✅ Completed
                  </Badge>
                )}
                {!timer.isActive && (timer.timeRemaining > 0 || timer.type === 'stopwatch') && (
                  <Badge variant="secondary">Ready</Badge>
                )}
              </div>

              {/* Enhanced Controls */}
              <div className="flex justify-center space-x-2">
                {!timer.isActive || timer.isPaused ? (
                  <Button
                    size="sm"
                    onClick={() => startTimer(timer.id)}
                    className="hover:scale-105 transition-transform"
                    disabled={timer.timeRemaining === 0 && timer.type !== 'stopwatch'}
                  >
                    <Play className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => pauseTimer(timer.id)} className="hover:scale-105 transition-transform">
                    <Pause className="h-4 w-4" />
                  </Button>
                )}
                <Button size="sm" variant="outline" onClick={() => stopTimer(timer.id)} className="hover:scale-105 transition-transform">
                  <Square className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => resetTimer(timer.id)} className="hover:scale-105 transition-transform">
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => deleteTimer(timer.id)}
                  className="text-destructive hover:text-destructive hover:scale-105 transition-transform"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {timers.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Timer className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No timers yet</h3>
            <p className="text-muted-foreground mb-6">Choose a preset or create your custom timer</p>
            <div className="flex justify-center space-x-4">
              {timerPresets.slice(0, 3).map((preset, index) => {
                const IconComponent = preset.icon;
                return (
                  <Button key={index} onClick={() => createTimerFromPreset(preset)} className="flex items-center space-x-2">
                    <IconComponent className="h-4 w-4" />
                    <span>{preset.name}</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Timers;