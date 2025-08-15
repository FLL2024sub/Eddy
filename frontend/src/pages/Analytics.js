import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Clock, 
  Target, 
  Calendar,
  Award,
  Zap,
  Brain,
  Activity,
  CheckCircle,
  Timer,
  Flame,
  Star,
  ArrowUp,
  ArrowDown,
  Crown,
  Trophy,
  Medal,
  Gem,
  Shield,
  Rocket,
  Mountain,
  Sunrise,
  Coffee,
  BookOpen,
  Heart,
  Lightbulb,
  Moon,
  Archive
} from 'lucide-react';

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalFocusTime: 847, // minutes
      pomodoroSessions: 34,
      tasksCompleted: 28,
      habitsCompleted: 85, // percentage
      productivity: 92, // percentage
      streakDays: 12
    },
    trends: {
      focusTime: { current: 847, previous: 763, change: 11 },
      tasks: { current: 28, previous: 31, change: -10 },
      habits: { current: 85, previous: 78, change: 9 },
      pomodoros: { current: 34, previous: 29, change: 17 }
    },
    weeklyData: [
      { day: 'Mon', focusTime: 120, tasks: 4, pomodoros: 5, habits: 90 },
      { day: 'Tue', focusTime: 105, tasks: 3, pomodoros: 4, habits: 80 },
      { day: 'Wed', focusTime: 135, tasks: 5, pomodoros: 6, habits: 100 },
      { day: 'Thu', focusTime: 98, tasks: 3, pomodoros: 4, habits: 70 },
      { day: 'Fri', focusTime: 142, tasks: 6, pomodoros: 6, habits: 90 },
      { day: 'Sat', focusTime: 89, tasks: 2, pomodoros: 3, habits: 60 },
      { day: 'Sun', focusTime: 158, tasks: 5, pomodoros: 6, habits: 100 }
    ],
    categories: {
      work: { time: 456, percentage: 54 },
      learning: { time: 203, percentage: 24 },
      personal: { time: 128, percentage: 15 },
      exercise: { time: 60, percentage: 7 }
    },
    achievements: [
      // Basic Achievements
      { id: 1, title: 'First Steps', description: 'Complete your first pomodoro session', icon: Timer, color: 'text-blue-500', earned: true, date: '2025-01-05', rarity: 'common' },
      { id: 2, title: 'Task Master', description: 'Complete 10 tasks in a day', icon: CheckCircle, color: 'text-green-500', earned: true, date: '2025-01-08', rarity: 'common' },
      { id: 3, title: 'Early Bird', description: 'Start a focus session before 7 AM', icon: Sunrise, color: 'text-yellow-500', earned: true, date: '2025-01-06', rarity: 'common' },
      
      // Streak Achievements
      { id: 4, title: 'Getting Started', description: '3-day habit streak', icon: Flame, color: 'text-orange-500', earned: true, date: '2025-01-07', rarity: 'common' },
      { id: 5, title: 'Consistency King', description: '7-day habit streak', icon: Crown, color: 'text-purple-500', earned: true, date: '2025-01-12', rarity: 'uncommon' },
      { id: 6, title: 'Streak Warrior', description: '14-day habit streak', icon: Shield, color: 'text-blue-600', earned: false, date: null, rarity: 'rare' },
      { id: 7, title: 'Unstoppable Force', description: '30-day habit streak', icon: Rocket, color: 'text-red-500', earned: false, date: null, rarity: 'epic' },
      { id: 8, title: 'Legend', description: '100-day habit streak', icon: Crown, color: 'text-yellow-600', earned: false, date: null, rarity: 'legendary' },
      
      // Focus Achievements
      { id: 9, title: 'Focus Padawan', description: 'Complete 10 pomodoro sessions', icon: Target, color: 'text-red-500', earned: true, date: '2025-01-09', rarity: 'common' },
      { id: 10, title: 'Focus Master', description: 'Complete 50 pomodoro sessions', icon: Brain, color: 'text-purple-600', earned: false, date: null, rarity: 'uncommon' },
      { id: 11, title: 'Deep Work Pro', description: '5 hours of focus in one day', icon: Mountain, color: 'text-blue-700', earned: false, date: null, rarity: 'rare' },
      { id: 12, title: 'Flow State Guru', description: '10 hours of focus in one day', icon: Zap, color: 'text-yellow-500', earned: false, date: null, rarity: 'epic' },
      { id: 13, title: 'Concentration Champion', description: '100 total hours of focus', icon: Trophy, color: 'text-gold-500', earned: false, date: null, rarity: 'legendary' },
      
      // Task Achievements
      { id: 14, title: 'Getting Things Done', description: 'Complete 25 tasks', icon: CheckCircle, color: 'text-green-600', earned: true, date: '2025-01-10', rarity: 'common' },
      { id: 15, title: 'Productivity Machine', description: 'Complete 100 tasks', icon: Activity, color: 'text-blue-500', earned: false, date: null, rarity: 'uncommon' },
      { id: 16, title: 'Task Destroyer', description: 'Complete 15 tasks in one day', icon: Zap, color: 'text-red-600', earned: false, date: null, rarity: 'rare' },
      { id: 17, title: 'Efficiency Expert', description: 'Complete 500 total tasks', icon: Crown, color: 'text-purple-700', earned: false, date: null, rarity: 'epic' },
      
      // Habit Achievements
      { id: 18, title: 'Habit Builder', description: '80% habit completion rate for a week', icon: Target, color: 'text-green-500', earned: true, date: '2025-01-14', rarity: 'common' },
      { id: 19, title: 'Perfect Week', description: '100% habit completion for a week', icon: Star, color: 'text-yellow-500', earned: false, date: null, rarity: 'uncommon' },
      { id: 20, title: 'Habit Master', description: '90% habit completion for a month', icon: Medal, color: 'text-blue-600', earned: false, date: null, rarity: 'rare' },
      { id: 21, title: 'Life Transformer', description: 'Maintain 5 habits for 30 days', icon: Heart, color: 'text-pink-500', earned: false, date: null, rarity: 'epic' },
      
      // Creative Achievements
      { id: 22, title: 'Note Taker', description: 'Create 10 notes', icon: BookOpen, color: 'text-blue-500', earned: true, date: '2025-01-11', rarity: 'common' },
      { id: 23, title: 'Idea Generator', description: 'Create 25 idea notes', icon: Lightbulb, color: 'text-yellow-500', earned: false, date: null, rarity: 'uncommon' },
      { id: 24, title: 'Journaling Journey', description: 'Write journal entries for 7 days', icon: BookOpen, color: 'text-purple-500', earned: false, date: null, rarity: 'rare' },
      { id: 25, title: 'Memory Keeper', description: 'Create 100 total notes', icon: Archive, color: 'text-gray-600', earned: false, date: null, rarity: 'epic' },
      
      // Time-based Achievements
      { id: 26, title: 'Night Owl', description: 'Complete a session after 10 PM', icon: Moon, color: 'text-indigo-500', earned: false, date: null, rarity: 'uncommon' },
      { id: 27, title: 'Coffee Lover', description: 'Start 10 morning sessions', icon: Coffee, color: 'text-amber-600', earned: false, date: null, rarity: 'common' },
      { id: 28, title: 'Weekend Warrior', description: 'Stay productive on weekends', icon: Activity, color: 'text-green-600', earned: false, date: null, rarity: 'uncommon' },
      
      // Special Achievements
      { id: 29, title: 'Productivity Guru', description: '95% overall productivity score', icon: Crown, color: 'text-gold-600', earned: false, date: null, rarity: 'legendary' },
      { id: 30, title: 'Perfect Balance', description: 'Excel in all areas for a week', icon: Gem, color: 'text-cyan-500', earned: false, date: null, rarity: 'legendary' },
      { id: 31, title: 'Time Master', description: 'Use every productivity feature in one day', icon: Clock, color: 'text-purple-600', earned: false, date: null, rarity: 'epic' },
      { id: 32, title: 'Zen Master', description: 'Complete 50 breathing exercises', icon: Heart, color: 'text-pink-400', earned: false, date: null, rarity: 'rare' }
    ]
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getTrendIcon = (change) => {
    if (change > 0) return <ArrowUp className="h-4 w-4 text-green-500" />;
    if (change < 0) return <ArrowDown className="h-4 w-4 text-red-500" />;
    return null;
  };

  const getTrendColor = (change) => {
    if (change > 0) return 'text-green-500';
    if (change < 0) return 'text-red-500';
    return 'text-muted-foreground';
  };

  const getProductivityLevel = (score) => {
    if (score >= 90) return { level: 'Excellent', color: 'text-green-500', bg: 'bg-green-500' };
    if (score >= 80) return { level: 'Good', color: 'text-blue-500', bg: 'bg-blue-500' };
    if (score >= 70) return { level: 'Average', color: 'text-yellow-500', bg: 'bg-yellow-500' };
    return { level: 'Needs Work', color: 'text-red-500', bg: 'bg-red-500' };
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50/50 dark:border-gray-700 dark:bg-gray-900/50';
      case 'uncommon': return 'border-green-300 bg-green-50/50 dark:border-green-700 dark:bg-green-900/20';
      case 'rare': return 'border-blue-300 bg-blue-50/50 dark:border-blue-700 dark:bg-blue-900/20';
      case 'epic': return 'border-purple-300 bg-purple-50/50 dark:border-purple-700 dark:bg-purple-900/20';
      case 'legendary': return 'border-yellow-300 bg-yellow-50/50 dark:border-yellow-700 dark:bg-yellow-900/20';
      default: return 'border-gray-300 bg-gray-50/50';
    }
  };

  const getRarityBadgeColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'bg-gray-500';
      case 'uncommon': return 'bg-green-500';
      case 'rare': return 'bg-blue-500';
      case 'epic': return 'bg-purple-500';
      case 'legendary': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const productivityLevel = getProductivityLevel(analyticsData.overview.productivity);
  const earnedAchievements = analyticsData.achievements.filter(a => a.earned);
  const totalAchievements = analyticsData.achievements.length;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">Track your productivity patterns and progress</p>
        </div>
        <div className="flex space-x-2">
          {['week', 'month', 'quarter'].map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedPeriod(period)}
              className="capitalize"
            >
              {period}
            </Button>
          ))}
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="relative overflow-hidden border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Focus Time</p>
                <p className="text-3xl font-bold">{formatTime(analyticsData.overview.totalFocusTime)}</p>
                <div className="flex items-center mt-2">
                  {getTrendIcon(analyticsData.trends.focusTime.change)}
                  <span className={`text-sm font-medium ${getTrendColor(analyticsData.trends.focusTime.change)}`}>
                    {Math.abs(analyticsData.trends.focusTime.change)}% vs last {selectedPeriod}
                  </span>
                </div>
              </div>
              <div className="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center">
                <Clock className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pomodoro Sessions</p>
                <p className="text-3xl font-bold">{analyticsData.overview.pomodoroSessions}</p>
                <div className="flex items-center mt-2">
                  {getTrendIcon(analyticsData.trends.pomodoros.change)}
                  <span className={`text-sm font-medium ${getTrendColor(analyticsData.trends.pomodoros.change)}`}>
                    {Math.abs(analyticsData.trends.pomodoros.change)}% vs last {selectedPeriod}
                  </span>
                </div>
              </div>
              <div className="w-14 h-14 bg-red-500 rounded-xl flex items-center justify-center">
                <Target className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tasks Completed</p>
                <p className="text-3xl font-bold">{analyticsData.overview.tasksCompleted}</p>
                <div className="flex items-center mt-2">
                  {getTrendIcon(analyticsData.trends.tasks.change)}
                  <span className={`text-sm font-medium ${getTrendColor(analyticsData.trends.tasks.change)}`}>
                    {Math.abs(analyticsData.trends.tasks.change)}% vs last {selectedPeriod}
                  </span>
                </div>
              </div>
              <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center">
                <CheckCircle className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Current Streak</p>
                <p className="text-3xl font-bold">{analyticsData.overview.streakDays} days</p>
                <div className="flex items-center mt-2">
                  <Flame className="h-4 w-4 text-orange-500 mr-1" />
                  <span className="text-sm font-medium text-muted-foreground">Keep it going!</span>
                </div>
              </div>
              <div className="w-14 h-14 bg-orange-500 rounded-xl flex items-center justify-center">
                <Flame className="h-7 w-7 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Productivity Score */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-6 w-6" />
            <span>Productivity Score</span>
          </CardTitle>
          <CardDescription>Overall productivity based on focus time, task completion, and habits</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-5xl font-bold">{analyticsData.overview.productivity}%</div>
              <div className={`text-xl font-semibold ${productivityLevel.color} mt-1`}>
                {productivityLevel.level}
              </div>
            </div>
            <div className="w-32 h-32 relative">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-gray-200 dark:text-gray-700"
                />
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray={`${analyticsData.overview.productivity}, 100`}
                  className={productivityLevel.color}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Brain className={`h-10 w-10 ${productivityLevel.color}`} />
              </div>
            </div>
          </div>
          <Progress value={analyticsData.overview.productivity} className="h-3 mt-6" />
        </CardContent>
      </Card>

      <Tabs defaultValue="achievements" className="space-y-6">
        <TabsList className="w-full">
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="weekly">Weekly Breakdown</TabsTrigger>
          <TabsTrigger value="categories">Time Categories</TabsTrigger>
          <TabsTrigger value="habits">Habit Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="achievements" className="space-y-6">
          {/* Achievement Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-yellow-500">{earnedAchievements.length}</div>
                <div className="text-sm text-muted-foreground">Achievements Earned</div>
                <Progress value={(earnedAchievements.length / totalAchievements) * 100} className="h-2 mt-2" />
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-blue-500">{totalAchievements - earnedAchievements.length}</div>
                <div className="text-sm text-muted-foreground">Remaining Goals</div>
                <div className="text-xs text-muted-foreground mt-1">Keep pushing forward!</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-purple-500">
                  {Math.round((earnedAchievements.length / totalAchievements) * 100)}%
                </div>
                <div className="text-sm text-muted-foreground">Completion Rate</div>
                <div className="text-xs text-muted-foreground mt-1">You're doing great!</div>
              </CardContent>
            </Card>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analyticsData.achievements.map((achievement) => {
              const IconComponent = achievement.icon;
              return (
                <Card 
                  key={achievement.id} 
                  className={`relative transition-all duration-300 hover:shadow-lg ${
                    achievement.earned 
                      ? getRarityColor(achievement.rarity)
                      : 'opacity-60 border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          achievement.earned ? 'bg-white dark:bg-gray-800 shadow-sm' : 'bg-gray-100 dark:bg-gray-700'
                        }`}>
                          <IconComponent className={`h-5 w-5 ${achievement.earned ? achievement.color : 'text-gray-400'}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm">{achievement.title}</h3>
                          <Badge 
                            className={`text-xs mt-1 ${getRarityBadgeColor(achievement.rarity)} hover:${getRarityBadgeColor(achievement.rarity)}`}
                          >
                            {achievement.rarity}
                          </Badge>
                        </div>
                      </div>
                      {achievement.earned && (
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{achievement.description}</p>
                    {achievement.earned && achievement.date && (
                      <p className="text-xs text-muted-foreground mt-2 font-medium">
                        Earned {new Date(achievement.date).toLocaleDateString()}
                      </p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="weekly" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Your productivity patterns throughout the week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {analyticsData.weeklyData.map((day, index) => (
                  <div key={day.day} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{day.day}</span>
                      <div className="flex space-x-6 text-sm text-muted-foreground">
                        <span>{formatTime(day.focusTime)}</span>
                        <span>{day.tasks} tasks</span>
                        <span>{day.pomodoros} 🍅</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <div className="text-xs font-medium text-muted-foreground">Focus Time</div>
                        <Progress value={(day.focusTime / 180) * 100} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="text-xs font-medium text-muted-foreground">Tasks</div>
                        <Progress value={(day.tasks / 8) * 100} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="text-xs font-medium text-muted-foreground">Habits</div>
                        <Progress value={day.habits} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Time Distribution</CardTitle>
              <CardDescription>How you spend your focused time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(analyticsData.categories).map(([category, data]) => (
                  <div key={category} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold capitalize">{category}</span>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm text-muted-foreground">{formatTime(data.time)}</span>
                        <Badge variant="outline" className="font-medium">{data.percentage}%</Badge>
                      </div>
                    </div>
                    <Progress value={data.percentage} className="h-3" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="habits" className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Habit Performance</CardTitle>
              <CardDescription>Your consistency with daily habits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-500">{analyticsData.overview.habitsCompleted}%</div>
                    <div className="text-sm text-muted-foreground">Weekly Completion Rate</div>
                  </div>
                  <Progress value={analyticsData.overview.habitsCompleted} className="h-3" />
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Best Day</span>
                    <span className="text-sm font-semibold">Wednesday (100%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Most Challenging</span>
                    <span className="text-sm font-semibold">Saturday (60%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Improvement</span>
                    <span className="text-sm font-semibold text-green-500">+9% vs last week</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;