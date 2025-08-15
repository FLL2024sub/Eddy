import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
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
  Settings
} from 'lucide-react';
import { mockTimers } from '../data/mockData';
import { useToast } from '../hooks/use-toast';

const Timers = () => {
  const [timers, setTimers] = useState(mockTimers);
  const [activeTimers, setActiveTimers] = useState(new Set());
  const { toast } = useToast();

  // Timer creation form
  const [newTimer, setNewTimer] = useState({
    name: '',
    type: 'pomodoro',
    duration: 25
  });

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  // Update active timers every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTimers(prevTimers => 
        prevTimers.map(timer => {
          if (timer.isActive && !timer.isPaused && timer.timeRemaining > 0) {
            const newTimeRemaining = timer.timeRemaining - 1;
            if (newTimeRemaining === 0) {
              toast({
                title: "Timer Completed!",
                description: `${timer.name} has finished.`,
              });
              return { ...timer, timeRemaining: 0, isActive: false };
            }
            return { ...timer, timeRemaining: newTimeRemaining };
          }
          return timer;
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [toast]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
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
      title: "Timer Started",
      description: "Timer is now running.",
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
          ? { ...timer, isActive: false, isPaused: false, timeRemaining: timer.duration }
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
          ? { ...timer, timeRemaining: timer.duration, isActive: false, isPaused: false }
          : timer
      )
    );
  };

  const deleteTimer = (id) => {
    setTimers(prev => prev.filter(timer => timer.id !== id));
    setActiveTimers(prev => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
  };

  const createTimer = () => {
    const duration = newTimer.type === 'pomodoro' ? 25 * 60 : 
                    newTimer.type === 'countdown' ? newTimer.duration * 60 : 0;
    
    const timer = {
      id: Date.now().toString(),
      name: newTimer.name || `${newTimer.type.charAt(0).toUpperCase() + newTimer.type.slice(1)} Timer`,
      type: newTimer.type,
      duration: duration,
      timeRemaining: duration,
      isActive: false,
      isPaused: false,
      createdAt: new Date().toISOString()
    };

    setTimers(prev => [...prev, timer]);
    setNewTimer({ name: '', type: 'pomodoro', duration: 25 });
    setIsCreateDialogOpen(false);
    
    toast({
      title: "Timer Created",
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

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Timers</h1>
          <p className="text-muted-foreground">Manage multiple timers simultaneously</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>New Timer</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Timer</DialogTitle>
              <DialogDescription>Set up a new timer for your productivity session</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="timer-name">Timer Name</Label>
                <Input
                  id="timer-name"
                  placeholder="My timer"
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
              <Button onClick={createTimer} className="w-full">
                Create Timer
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Active Timers Summary */}
      {activeTimers.size > 0 && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-primary">Active Sessions</CardTitle>
            <CardDescription>{activeTimers.size} timer(s) currently running</CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Timers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {timers.map((timer) => (
          <Card key={timer.id} className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg ${
            timer.isActive && !timer.isPaused ? 'ring-2 ring-primary border-primary' : ''
          }`}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2 text-lg">
                  {getTimerIcon(timer.type)}
                  <span>{timer.name}</span>
                </CardTitle>
                <Badge variant={timer.isActive ? 'default' : 'secondary'}>
                  {timer.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Time Display */}
              <div className="text-center">
                <div className="text-4xl font-bold font-mono">
                  {timer.type === 'stopwatch' 
                    ? formatTime(timer.duration - timer.timeRemaining)
                    : formatTime(timer.timeRemaining)
                  }
                </div>
                {timer.type !== 'stopwatch' && (
                  <div className="w-full bg-secondary rounded-full h-2 mt-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${getProgress(timer)}%` }}
                    ></div>
                  </div>
                )}
              </div>

              {/* Status */}
              <div className="flex justify-center">
                {timer.isActive && !timer.isPaused && (
                  <Badge className="bg-green-500 hover:bg-green-600">Running</Badge>
                )}
                {timer.isActive && timer.isPaused && (
                  <Badge variant="outline">Paused</Badge>
                )}
                {!timer.isActive && timer.timeRemaining === 0 && timer.type !== 'stopwatch' && (
                  <Badge className="bg-blue-500 hover:bg-blue-600">Completed</Badge>
                )}
                {!timer.isActive && timer.timeRemaining > 0 && (
                  <Badge variant="secondary">Ready</Badge>
                )}
              </div>

              {/* Controls */}
              <div className="flex justify-center space-x-2">
                {!timer.isActive || timer.isPaused ? (
                  <Button
                    size="sm"
                    onClick={() => startTimer(timer.id)}
                    disabled={timer.timeRemaining === 0 && timer.type !== 'stopwatch'}
                  >
                    <Play className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" onClick={() => pauseTimer(timer.id)}>
                    <Pause className="h-4 w-4" />
                  </Button>
                )}
                <Button size="sm" variant="outline" onClick={() => stopTimer(timer.id)}>
                  <Square className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" onClick={() => resetTimer(timer.id)}>
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => deleteTimer(timer.id)}
                  className="text-destructive hover:text-destructive"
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
            <Timer className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No timers yet</h3>
            <p className="text-muted-foreground mb-4">Create your first timer to get started</p>
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Timer
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Timers;