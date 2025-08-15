import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Brain, 
  Target, 
  Zap, 
  Eye, 
  Volume2, 
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Waves,
  Cloud,
  Wind,
  Droplets
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Focus = () => {
  const [currentMode, setCurrentMode] = useState(null);
  const [sessionTime, setSessionTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [ambientSound, setAmbientSound] = useState(null);
  const [breathingPhase, setBreathingPhase] = useState('inhale');
  const [breathingCount, setBreathingCount] = useState(0);
  const { toast } = useToast();

  const focusModes = [
    {
      id: 'deep-work',
      name: 'Deep Work',
      description: 'Block distractions for intense focus sessions',
      icon: Brain,
      color: 'bg-blue-500',
      duration: 90 * 60, // 90 minutes
      features: ['Website blocking', 'Notification silence', 'Progress tracking']
    },
    {
      id: 'pomodoro-focus',
      name: 'Pomodoro Focus',
      description: 'Traditional 25/5 minute focus/break cycles',
      icon: Target,
      color: 'bg-red-500',
      duration: 25 * 60, // 25 minutes
      features: ['25min work + 5min break', 'Session tracking', 'Achievement system']
    },
    {
      id: 'flow-state',
      name: 'Flow State',
      description: 'Extended focus with ambient sounds',
      icon: Waves,
      color: 'bg-purple-500',
      duration: 120 * 60, // 2 hours
      features: ['Ambient soundscapes', 'No time pressure', 'Gentle reminders']
    }
  ];

  const ambientSounds = [
    { id: 'rain', name: 'Rain', icon: Droplets, color: 'text-blue-500' },
    { id: 'forest', name: 'Forest', icon: Wind, color: 'text-green-500' },
    { id: 'waves', name: 'Ocean Waves', icon: Waves, color: 'text-blue-400' },
    { id: 'white-noise', name: 'White Noise', icon: Volume2, color: 'text-gray-500' }
  ];

  // Timer logic
  useEffect(() => {
    let interval = null;
    if (isActive && currentMode) {
      interval = setInterval(() => {
        setSessionTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, currentMode]);

  // Breathing exercise logic
  useEffect(() => {
    let breathingInterval = null;
    if (currentMode?.id === 'breathing') {
      breathingInterval = setInterval(() => {
        setBreathingPhase(prev => {
          if (prev === 'inhale') return 'hold';
          if (prev === 'hold') return 'exhale';
          if (prev === 'exhale') {
            setBreathingCount(count => count + 1);
            return 'inhale';
          }
          return 'inhale';
        });
      }, 4000); // 4 seconds per phase
    }
    return () => clearInterval(breathingInterval);
  }, [currentMode]);

  const startFocusSession = (mode) => {
    setCurrentMode(mode);
    setSessionTime(0);
    setIsActive(true);
    toast({
      title: `${mode.name} Started`,
      description: 'Focus session is beginning. Stay concentrated!',
    });
  };

  const pauseSession = () => {
    setIsActive(!isActive);
    toast({
      title: isActive ? 'Session Paused' : 'Session Resumed',
      description: isActive ? 'Take a moment to rest' : 'Back to focus mode',
    });
  };

  const endSession = () => {
    const minutes = Math.floor(sessionTime / 60);
    setCurrentMode(null);
    setSessionTime(0);
    setIsActive(false);
    setAmbientSound(null);
    toast({
      title: 'Focus Session Complete!',
      description: `Great work! You focused for ${minutes} minutes.`,
    });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    if (!currentMode) return 0;
    return Math.min((sessionTime / currentMode.duration) * 100, 100);
  };

  const startBreathingExercise = () => {
    setCurrentMode({ id: 'breathing', name: 'Breathing Exercise', color: 'bg-green-500' });
    setBreathingCount(0);
    setBreathingPhase('inhale');
    toast({
      title: 'Breathing Exercise Started',
      description: 'Follow the rhythm and breathe deeply',
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Focus Center</h1>
        <p className="text-muted-foreground">Advanced focus tools and distraction blocking</p>
      </div>

      {!currentMode ? (
        <>
          {/* Focus Mode Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {focusModes.map((mode) => {
              const IconComponent = mode.icon;
              return (
                <Card key={mode.id} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${mode.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle>{mode.name}</CardTitle>
                    <CardDescription>{mode.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="text-sm text-muted-foreground">
                        Duration: {Math.floor(mode.duration / 60)} minutes
                      </div>
                      <div className="space-y-2">
                        {mode.features.map((feature, index) => (
                          <div key={index} className="flex items-center text-sm">
                            <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                      <Button 
                        className="w-full" 
                        onClick={() => startFocusSession(mode)}
                      >
                        Start {mode.name}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Focus Tools</CardTitle>
              <CardDescription>Instant access to focus-enhancing exercises</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col space-y-2"
                  onClick={startBreathingExercise}
                >
                  <Eye className="h-6 w-6" />
                  <span>Breathing Exercise</span>
                  <span className="text-xs text-muted-foreground">4-4-4 rhythm</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-20 flex flex-col space-y-2"
                  onClick={() => {
                    toast({
                      title: 'Website Blocker Activated',
                      description: 'Distracting websites are now blocked',
                    });
                  }}
                >
                  <Zap className="h-6 w-6" />
                  <span>Block Distractions</span>
                  <span className="text-xs text-muted-foreground">Social media & more</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        /* Active Focus Session */
        <div className="space-y-6">
          {/* Session Header */}
          <Card className={`${currentMode.color}/10 border-2`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">{currentMode.name}</h2>
                  <p className="text-muted-foreground">
                    {currentMode.id === 'breathing' 
                      ? `${breathingCount} breaths completed` 
                      : `${formatTime(sessionTime)} elapsed`
                    }
                  </p>
                </div>
                <div className="flex space-x-2">
                  {currentMode.id !== 'breathing' && (
                    <Button variant="outline" onClick={pauseSession}>
                      {isActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                  )}
                  <Button variant="outline" onClick={endSession}>
                    <RotateCcw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              {currentMode.id !== 'breathing' && (
                <div className="mt-4">
                  <Progress value={getProgress()} className="h-2" />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>Progress</span>
                    <span>{Math.round(getProgress())}%</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Breathing Exercise Visual */}
          {currentMode.id === 'breathing' && (
            <Card>
              <CardContent className="p-8">
                <div className="text-center space-y-8">
                  <div className="relative">
                    <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center transition-transform duration-4000 ${
                      breathingPhase === 'inhale' ? 'scale-110' : 
                      breathingPhase === 'hold' ? 'scale-110' : 'scale-90'
                    }`}>
                      <div className="text-white font-bold text-lg capitalize">{breathingPhase}</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold">
                      {breathingPhase === 'inhale' ? 'Breathe In' : 
                       breathingPhase === 'hold' ? 'Hold' : 'Breathe Out'}
                    </div>
                    <div className="text-muted-foreground">
                      {breathingPhase === 'inhale' ? 'Fill your lungs slowly' : 
                       breathingPhase === 'hold' ? 'Hold your breath gently' : 'Release slowly and completely'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Ambient Sounds */}
          {currentMode.id !== 'breathing' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Volume2 className="h-5 w-5" />
                  <span>Ambient Sounds</span>
                </CardTitle>
                <CardDescription>Choose background sounds to enhance focus</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {ambientSounds.map((sound) => {
                    const IconComponent = sound.icon;
                    return (
                      <Button
                        key={sound.id}
                        variant={ambientSound === sound.id ? "default" : "outline"}
                        className="h-16 flex flex-col space-y-1"
                        onClick={() => setAmbientSound(ambientSound === sound.id ? null : sound.id)}
                      >
                        <IconComponent className={`h-5 w-5 ${sound.color}`} />
                        <span className="text-xs">{sound.name}</span>
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Focus Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Session Time</p>
                    <p className="text-2xl font-bold">{formatTime(sessionTime)}</p>
                  </div>
                  <Brain className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Focus Level</p>
                    <p className="text-2xl font-bold text-green-500">High</p>
                  </div>
                  <Target className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Distractions</p>
                    <p className="text-2xl font-bold text-blue-500">Blocked</p>
                  </div>
                  <Zap className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default Focus;