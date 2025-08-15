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
  ArrowDown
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
      { id: 1, title: 'Focus Master', description: 'Completed 30+ pomodoro sessions', earned: true, date: '2025-01-10' },
      { id: 2, title: 'Consistency King', description: '10+ day streak', earned: true, date: '2025-01-12' },
      { id: 3, title: 'Task Crusher', description: 'Completed 25+ tasks', earned: true, date: '2025-01-08' },
      { id: 4, title: 'Habit Builder', description: '80%+ habit completion rate', earned: true, date: '2025-01-14' },
      { id: 5, title: 'Deep Work Pro', description: '100+ hours of focus time', earned: false, date: null },
      { id: 6, title: 'Productivity Guru', description: '95%+ productivity score', earned: false, date: null }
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

  const productivityLevel = getProductivityLevel(analyticsData.overview.productivity);

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Track your productivity patterns and progress</p>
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
        <Card className="relative overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Focus Time</p>
                <p className="text-2xl font-bold">{formatTime(analyticsData.overview.totalFocusTime)}</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(analyticsData.trends.focusTime.change)}
                  <span className={`text-sm ${getTrendColor(analyticsData.trends.focusTime.change)}`}>
                    {Math.abs(analyticsData.trends.focusTime.change)}% vs last {selectedPeriod}
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pomodoro Sessions</p>
                <p className="text-2xl font-bold">{analyticsData.overview.pomodoroSessions}</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(analyticsData.trends.pomodoros.change)}
                  <span className={`text-sm ${getTrendColor(analyticsData.trends.pomodoros.change)}`}>
                    {Math.abs(analyticsData.trends.pomodoros.change)}% vs last {selectedPeriod}
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                <Target className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tasks Completed</p>
                <p className="text-2xl font-bold">{analyticsData.overview.tasksCompleted}</p>
                <div className="flex items-center mt-1">
                  {getTrendIcon(analyticsData.trends.tasks.change)}
                  <span className={`text-sm ${getTrendColor(analyticsData.trends.tasks.change)}`}>
                    {Math.abs(analyticsData.trends.tasks.change)}% vs last {selectedPeriod}
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Streak</p>
                <p className="text-2xl font-bold">{analyticsData.overview.streakDays} days</p>
                <div className="flex items-center mt-1">
                  <Flame className="h-4 w-4 text-orange-500 mr-1" />
                  <span className="text-sm text-muted-foreground">Keep it going!</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <Flame className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Productivity Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5" />
            <span>Productivity Score</span>
          </CardTitle>
          <CardDescription>Overall productivity based on focus time, task completion, and habits</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-4xl font-bold">{analyticsData.overview.productivity}%</div>
              <div className={`text-lg font-semibold ${productivityLevel.color}`}>
                {productivityLevel.level}
              </div>
            </div>
            <div className="w-24 h-24 relative">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-gray-200"
                />
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray={`${analyticsData.overview.productivity}, 100`}
                  className={productivityLevel.color}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Brain className={`h-8 w-8 ${productivityLevel.color}`} />
              </div>
            </div>
          </div>
          <Progress value={analyticsData.overview.productivity} className="h-2" />
        </CardContent>
      </Card>

      <Tabs defaultValue="weekly" className="space-y-4">
        <TabsList>
          <TabsTrigger value="weekly">Weekly Breakdown</TabsTrigger>
          <TabsTrigger value="categories">Time Categories</TabsTrigger>
          <TabsTrigger value="habits">Habit Analysis</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="weekly" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Your productivity patterns throughout the week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {analyticsData.weeklyData.map((day, index) => (
                  <div key={day.day} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{day.day}</span>
                      <div className="flex space-x-4 text-sm text-muted-foreground">
                        <span>{formatTime(day.focusTime)}</span>
                        <span>{day.tasks} tasks</span>
                        <span>{day.pomodoros} 🍅</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="space-y-1">
                        <div className="text-xs text-muted-foreground">Focus</div>
                        <Progress value={(day.focusTime / 180) * 100} className="h-2" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs text-muted-foreground">Tasks</div>
                        <Progress value={(day.tasks / 8) * 100} className="h-2" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs text-muted-foreground">Habits</div>
                        <Progress value={day.habits} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Time Distribution</CardTitle>
              <CardDescription>How you spend your focused time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(analyticsData.categories).map(([category, data]) => (
                  <div key={category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium capitalize">{category}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">{formatTime(data.time)}</span>
                        <Badge variant="outline">{data.percentage}%</Badge>
                      </div>
                    </div>
                    <Progress value={data.percentage} className="h-3" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="habits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Habit Performance</CardTitle>
              <CardDescription>Your consistency with daily habits</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-500">{analyticsData.overview.habitsCompleted}%</div>
                    <div className="text-sm text-muted-foreground">Weekly Completion Rate</div>
                  </div>
                  <Progress value={analyticsData.overview.habitsCompleted} className="h-3" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Best Day</span>
                    <span className="text-sm font-medium">Wednesday (100%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Most Challenging</span>
                    <span className="text-sm font-medium">Saturday (60%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Improvement</span>
                    <span className="text-sm font-medium text-green-500">+9% vs last week</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analyticsData.achievements.map((achievement) => (
              <Card key={achievement.id} className={`relative ${achievement.earned ? 'border-yellow-200 bg-yellow-50/50 dark:border-yellow-800 dark:bg-yellow-950/20' : 'opacity-75'}`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        {achievement.earned ? (
                          <Award className="h-5 w-5 text-yellow-500" />
                        ) : (
                          <Award className="h-5 w-5 text-muted-foreground" />
                        )}
                        <h3 className="font-semibold">{achievement.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      {achievement.earned && achievement.date && (
                        <p className="text-xs text-muted-foreground">
                          Earned on {new Date(achievement.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    {achievement.earned && (
                      <Badge className="bg-yellow-500 hover:bg-yellow-600">
                        <Star className="h-3 w-3 mr-1" />
                        Earned
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;