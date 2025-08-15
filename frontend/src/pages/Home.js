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
import { mockStats, mockTasks, mockEvents } from '../data/mockData';

const Home = () => {
  const todayTasks = mockTasks.filter(task => 
    !task.completed && 
    new Date(task.dueDate).toDateString() === new Date().toDateString()
  );

  const upcomingEvents = mockEvents.filter(event => 
    new Date(event.start) > new Date()
  ).slice(0, 3);

  const completionRate = Math.round((mockStats.tasksCompleted / mockStats.tasksTotal) * 100);

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      {/* Welcome Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Welcome to Your Productivity Hub
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Manage your time, tasks, and schedule all in one place. Stay focused, organized, and productive.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasks Progress</CardTitle>
            <Target className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.tasksCompleted}/{mockStats.tasksTotal}</div>
            <Progress value={completionRate} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">{completionRate}% complete</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Focus Sessions</CardTitle>
            <Timer className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.pomodoroSessions}</div>
            <p className="text-xs text-muted-foreground">Pomodoro sessions today</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Focus Time</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.floor(mockStats.totalFocusTime / 3600)}h</div>
            <p className="text-xs text-muted-foreground">Total focus time today</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
            <CalendarDays className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.upcomingEvents}</div>
            <p className="text-xs text-muted-foreground">Events this week</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Quick Actions</span>
          </CardTitle>
          <CardDescription>Jump into your most used features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <Link to="/timers">
              <Button className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-transform duration-200">
                <Timer className="h-6 w-6" />
                <span className="text-xs">Start Timer</span>
              </Button>
            </Link>
            <Link to="/focus">
              <Button className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-transform duration-200" variant="outline">
                <Brain className="h-6 w-6" />
                <span className="text-xs">Focus Mode</span>
              </Button>
            </Link>
            <Link to="/tasks">
              <Button className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-transform duration-200" variant="outline">
                <CheckSquare className="h-6 w-6" />
                <span className="text-xs">Add Task</span>
              </Button>
            </Link>
            <Link to="/habits">
              <Button className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-transform duration-200" variant="outline">
                <Target className="h-6 w-6" />
                <span className="text-xs">Track Habits</span>
              </Button>
            </Link>
            <Link to="/notes">
              <Button className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-transform duration-200" variant="outline">
                <FileText className="h-6 w-6" />
                <span className="text-xs">Quick Note</span>
              </Button>
            </Link>
            <Link to="/analytics">
              <Button className="w-full h-20 flex flex-col space-y-2 hover:scale-105 transition-transform duration-200" variant="outline">
                <BarChart3 className="h-6 w-6" />
                <span className="text-xs">View Stats</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Today's Tasks & Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <CheckSquare className="h-5 w-5" />
                <span>Today's Tasks</span>
              </span>
              <Badge variant="secondary">
                {todayTasks.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todayTasks.length > 0 ? (
              <div className="space-y-3">
                {todayTasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-medium">{task.title}</h4>
                      <p className="text-sm text-muted-foreground">{task.description}</p>
                    </div>
                    <Badge variant={task.priority === 'high' ? 'destructive' : task.priority === 'medium' ? 'default' : 'secondary'}>
                      {task.priority}
                    </Badge>
                  </div>
                ))}
                {todayTasks.length > 3 && (
                  <Link to="/tasks">
                    <Button variant="ghost" className="w-full">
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
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Upcoming Events</span>
              </span>
              <Badge variant="secondary">
                {upcomingEvents.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingEvents.length > 0 ? (
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-medium">{event.title}</h4>
                      <p className="text-sm text-muted-foreground">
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