import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { 
  Timer, 
  Calendar, 
  CheckSquare, 
  TrendingUp, 
  Clock,
  Target,
  CalendarDays,
  AlertCircle,
  Brain,
  FileText,
  BarChart3,
  Zap
} from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const Home = () => {
  const { userData } = useUser();
  
  const todayTasks = userData.tasks.filter(task => 
    !task.completed && 
    new Date(task.dueDate).toDateString() === new Date().toDateString()
  );

  const upcomingEvents = userData.events.filter(event => 
    new Date(event.start) > new Date()
  ).slice(0, 3);

  const completionRate = userData.stats.tasksTotal > 0 
    ? Math.round((userData.stats.tasksCompleted / userData.stats.tasksTotal) * 100)
    : 0;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      {/* Welcome Section */}
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
          Welcome to Your Productivity Hub
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Manage your time, tasks, and schedule all in one place. Stay focused, organized, and productive.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tasks Progress</p>
                <p className="text-3xl font-bold">{userData.stats.tasksCompleted}/{userData.stats.tasksTotal}</p>
                <Progress value={completionRate} className="mt-3 h-2" />
                <p className="text-xs text-muted-foreground mt-2">{completionRate}% complete</p>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Target className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Focus Sessions</p>
                <p className="text-3xl font-bold">{userData.stats.pomodoroSessions}</p>
                <p className="text-xs text-muted-foreground mt-2">Pomodoro sessions today</p>
              </div>
              <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
                <Timer className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Focus Time</p>
                <p className="text-3xl font-bold">{Math.floor(userData.stats.totalFocusTime / 3600)}h</p>
                <p className="text-xs text-muted-foreground mt-2">Total focus time today</p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Upcoming Events</p>
                <p className="text-3xl font-bold">{userData.stats.upcomingEvents}</p>
                <p className="text-xs text-muted-foreground mt-2">Events this week</p>
              </div>
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                <CalendarDays className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Quick Actions</span>
          </CardTitle>
          <CardDescription>Jump into your most used features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Link to="/timers">
              <Button className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-all duration-200 rounded-xl shadow-md hover:shadow-lg">
                <Timer className="h-6 w-6" />
                <span className="text-xs font-medium">Start Timer</span>
              </Button>
            </Link>
            <Link to="/focus">
              <Button variant="outline" className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-all duration-200 rounded-xl shadow-md hover:shadow-lg">
                <Brain className="h-6 w-6" />
                <span className="text-xs font-medium">Focus Mode</span>
              </Button>
            </Link>
            <Link to="/tasks">
              <Button variant="outline" className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-all duration-200 rounded-xl shadow-md hover:shadow-lg">
                <CheckSquare className="h-6 w-6" />
                <span className="text-xs font-medium">Add Task</span>
              </Button>
            </Link>
            <Link to="/habits">
              <Button variant="outline" className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-all duration-200 rounded-xl shadow-md hover:shadow-lg">
                <Target className="h-6 w-6" />
                <span className="text-xs font-medium">Track Habits</span>
              </Button>
            </Link>
            <Link to="/notes">
              <Button variant="outline" className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-all duration-200 rounded-xl shadow-md hover:shadow-lg">
                <FileText className="h-6 w-6" />
                <span className="text-xs font-medium">Quick Note</span>
              </Button>
            </Link>
            <Link to="/analytics">
              <Button variant="outline" className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-all duration-200 rounded-xl shadow-md hover:shadow-lg">
                <BarChart3 className="h-6 w-6" />
                <span className="text-xs font-medium">View Stats</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Today's Tasks & Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <CheckSquare className="h-5 w-5" />
                <span>Today's Tasks</span>
              </span>
              <Badge variant="secondary" className="rounded-full">
                {todayTasks.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todayTasks.length > 0 ? (
              <div className="space-y-3">
                {todayTasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-4 rounded-xl border hover:bg-accent/50 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-medium">{task.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                    </div>
                    <Badge variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'default' : 'secondary'} className="rounded-full">
                      {task.priority}
                    </Badge>
                  </div>
                ))}
                {todayTasks.length > 3 && (
                  <Link to="/tasks">
                    <Button variant="ghost" className="w-full mt-4 rounded-xl">
                      View {todayTasks.length - 3} more tasks
                    </Button>
                  </Link>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckSquare className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                <p className="text-muted-foreground">No tasks for today</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Upcoming Events</span>
              </span>
              <Badge variant="secondary" className="rounded-full">
                {upcomingEvents.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingEvents.length > 0 ? (
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-4 rounded-xl border hover:bg-accent/50 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-medium">{event.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {new Date(event.start).toLocaleDateString()} at {new Date(event.start).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                      </p>
                    </div>
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: event.color }}></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                <p className="text-muted-foreground">No upcoming events</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Home;