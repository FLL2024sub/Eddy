import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Checkbox } from '../components/ui/checkbox';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { 
  Plus, 
  Flame, 
  Trophy, 
  Calendar,
  TrendingUp,
  CheckCircle,
  Circle,
  Target,
  Zap,
  BookOpen,
  Dumbbell,
  Droplets,
  Moon,
  Coffee,
  Heart
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Habits = () => {
  const [habits, setHabits] = useState([
    {
      id: '1',
      name: 'Morning Meditation',
      description: 'Start the day with 10 minutes of mindfulness',
      icon: 'heart',
      color: 'bg-pink-500',
      streak: 7,
      completedToday: true,
      weekProgress: [true, true, false, true, true, true, true], // Last 7 days
      target: 'daily',
      category: 'wellness'
    },
    {
      id: '2', 
      name: 'Read 30 Pages',
      description: 'Daily reading habit for continuous learning',
      icon: 'book',
      color: 'bg-blue-500',
      streak: 12,
      completedToday: false,
      weekProgress: [true, true, true, false, true, true, false],
      target: 'daily',
      category: 'learning'
    },
    {
      id: '3',
      name: 'Drink 8 Glasses Water',
      description: 'Stay hydrated throughout the day',
      icon: 'droplets',
      color: 'bg-cyan-500',
      streak: 3,
      completedToday: false,
      weekProgress: [false, true, true, true, false, false, false],
      target: 'daily',
      category: 'health'
    },
    {
      id: '4',
      name: 'Exercise',
      description: 'At least 30 minutes of physical activity',
      icon: 'dumbbell',
      color: 'bg-green-500',
      streak: 5,
      completedToday: true,
      weekProgress: [true, false, true, true, true, true, true],
      target: 'daily',
      category: 'fitness'
    }
  ]);

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newHabit, setNewHabit] = useState({
    name: '',
    description: '',
    icon: 'target',
    color: 'bg-blue-500',
    target: 'daily',
    category: 'personal'
  });

  const { toast } = useToast();

  const habitIcons = {
    target: Target,
    heart: Heart,
    book: BookOpen,
    dumbbell: Dumbbell,
    droplets: Droplets,
    moon: Moon,
    coffee: Coffee,
    zap: Zap
  };

  const habitColors = [
    { value: 'bg-blue-500', label: 'Blue' },
    { value: 'bg-green-500', label: 'Green' },
    { value: 'bg-purple-500', label: 'Purple' },
    { value: 'bg-pink-500', label: 'Pink' },
    { value: 'bg-yellow-500', label: 'Yellow' },
    { value: 'bg-red-500', label: 'Red' },
    { value: 'bg-cyan-500', label: 'Cyan' },
    { value: 'bg-orange-500', label: 'Orange' }
  ];

  const categories = [
    { value: 'wellness', label: 'Wellness' },
    { value: 'fitness', label: 'Fitness' },
    { value: 'learning', label: 'Learning' },
    { value: 'health', label: 'Health' },
    { value: 'productivity', label: 'Productivity' },
    { value: 'personal', label: 'Personal' }
  ];

  const toggleHabitCompletion = (id) => {
    setHabits(prev => 
      prev.map(habit => {
        if (habit.id === id) {
          const wasCompleted = habit.completedToday;
          const newCompleted = !wasCompleted;
          const newStreak = newCompleted ? habit.streak + 1 : Math.max(0, habit.streak - 1);
          
          // Update week progress (assuming today is the last day in the array)
          const newWeekProgress = [...habit.weekProgress];
          newWeekProgress[6] = newCompleted;
          
          toast({
            title: newCompleted ? "Habit Completed! 🎉" : "Habit Unchecked",
            description: newCompleted 
              ? `Great job! Your streak is now ${newStreak} days.`
              : "Don't worry, you can still complete it today!",
          });
          
          return {
            ...habit,
            completedToday: newCompleted,
            streak: newStreak,
            weekProgress: newWeekProgress
          };
        }
        return habit;
      })
    );
  };

  const createHabit = () => {
    const habit = {
      id: Date.now().toString(),
      ...newHabit,
      streak: 0,
      completedToday: false,
      weekProgress: [false, false, false, false, false, false, false]
    };

    setHabits(prev => [...prev, habit]);
    setNewHabit({
      name: '',
      description: '',
      icon: 'target',
      color: 'bg-blue-500',
      target: 'daily',
      category: 'personal'
    });
    setIsCreateDialogOpen(false);
    
    toast({
      title: "New Habit Created!",
      description: `${habit.name} has been added to your habit tracker.`,
    });
  };

  const deleteHabit = (id) => {
    setHabits(prev => prev.filter(habit => habit.id !== id));
    toast({
      title: "Habit Deleted",
      description: "Habit has been removed from your tracker.",
    });
  };

  const getWeeklyCompletionRate = (weekProgress) => {
    const completed = weekProgress.filter(day => day).length;
    return Math.round((completed / 7) * 100);
  };

  const getTotalStats = () => {
    const totalHabits = habits.length;
    const completedToday = habits.filter(h => h.completedToday).length;
    const averageStreak = habits.length > 0 
      ? Math.round(habits.reduce((sum, h) => sum + h.streak, 0) / habits.length)
      : 0;
    const longestStreak = habits.length > 0 
      ? Math.max(...habits.map(h => h.streak))
      : 0;
    
    return { totalHabits, completedToday, averageStreak, longestStreak };
  };

  const stats = getTotalStats();

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Habit Tracker</h1>
          <p className="text-muted-foreground">Build consistent daily habits for long-term success</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>New Habit</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Habit</DialogTitle>
              <DialogDescription>Start building a new positive habit</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="habit-name">Habit Name</Label>
                <Input
                  id="habit-name"
                  placeholder="e.g., Morning walk"
                  value={newHabit.name}
                  onChange={(e) => setNewHabit(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="habit-description">Description</Label>
                <Input
                  id="habit-description"
                  placeholder="Why is this habit important?"
                  value={newHabit.description}
                  onChange={(e) => setNewHabit(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="habit-icon">Icon</Label>
                  <Select value={newHabit.icon} onValueChange={(value) => setNewHabit(prev => ({ ...prev, icon: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(habitIcons).map((iconKey) => {
                        const IconComponent = habitIcons[iconKey];
                        return (
                          <SelectItem key={iconKey} value={iconKey}>
                            <div className="flex items-center space-x-2">
                              <IconComponent className="h-4 w-4" />
                              <span className="capitalize">{iconKey}</span>
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="habit-category">Category</Label>
                  <Select value={newHabit.category} onValueChange={(value) => setNewHabit(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="habit-color">Color</Label>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {habitColors.map((color) => (
                    <Button
                      key={color.value}
                      variant={newHabit.color === color.value ? "default" : "outline"}
                      className="h-10 w-full"
                      onClick={() => setNewHabit(prev => ({ ...prev, color: color.value }))}
                    >
                      <div className={`w-4 h-4 rounded-full ${color.value}`}></div>
                    </Button>
                  ))}
                </div>
              </div>
              <Button onClick={createHabit} className="w-full">
                Create Habit
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Progress</p>
                <p className="text-2xl font-bold">{stats.completedToday}/{stats.totalHabits}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Average Streak</p>
                <p className="text-2xl font-bold">{stats.averageStreak}</p>
              </div>
              <Flame className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Longest Streak</p>
                <p className="text-2xl font-bold">{stats.longestStreak}</p>
              </div>
              <Trophy className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Habits</p>
                <p className="text-2xl font-bold">{stats.totalHabits}</p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Today's Completion Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Today's Progress</span>
          </CardTitle>
          <CardDescription>
            Complete your daily habits - {stats.completedToday} of {stats.totalHabits} done
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={stats.totalHabits > 0 ? (stats.completedToday / stats.totalHabits) * 100 : 0} className="h-3" />
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>Daily Completion</span>
            <span>{stats.totalHabits > 0 ? Math.round((stats.completedToday / stats.totalHabits) * 100) : 0}%</span>
          </div>
        </CardContent>
      </Card>

      {/* Habits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {habits.map((habit) => {
          const IconComponent = habitIcons[habit.icon];
          const weeklyRate = getWeeklyCompletionRate(habit.weekProgress);
          
          return (
            <Card key={habit.id} className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg ${
              habit.completedToday ? 'ring-2 ring-green-500 border-green-500' : ''
            }`}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-lg ${habit.color} flex items-center justify-center`}>
                    <IconComponent className="h-5 w-5 text-white" />
                  </div>
                  <Badge variant="outline" className="capitalize">
                    {habit.category}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{habit.name}</CardTitle>
                <CardDescription>{habit.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Completion Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={habit.completedToday}
                      onCheckedChange={() => toggleHabitCompletion(habit.id)}
                      className="h-5 w-5"
                    />
                    <span className={habit.completedToday ? 'line-through text-muted-foreground' : ''}>
                      Complete today
                    </span>
                  </div>
                  {habit.completedToday && (
                    <Badge className="bg-green-500 hover:bg-green-600">
                      ✓ Done
                    </Badge>
                  )}
                </div>

                {/* Streak Display */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span className="text-sm font-medium">Streak</span>
                  </div>
                  <Badge variant={habit.streak > 7 ? 'default' : 'secondary'}>
                    {habit.streak} days
                  </Badge>
                </div>

                {/* Week Progress Visualization */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">This Week</span>
                    <span className="text-sm text-muted-foreground">{weeklyRate}%</span>
                  </div>
                  <div className="flex space-x-1">
                    {habit.weekProgress.map((completed, index) => (
                      <div
                        key={index}
                        className={`w-8 h-8 rounded flex items-center justify-center text-xs font-medium ${
                          completed 
                            ? `${habit.color} text-white` 
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'][index]}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Weekly Progress Bar */}
                <div className="space-y-1">
                  <Progress value={weeklyRate} className="h-2" />
                </div>

                {/* Actions */}
                <div className="flex justify-end">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => deleteHabit(habit.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {habits.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Target className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No habits yet</h3>
            <p className="text-muted-foreground mb-6">
              Start building positive habits that will compound over time
            </p>
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Habit
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Habits;