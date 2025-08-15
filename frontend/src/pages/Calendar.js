import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Calendar as CalendarComponent } from '../components/ui/calendar';
import { 
  Calendar as CalendarIcon, 
  Plus, 
  Clock, 
  MapPin, 
  Users, 
  Edit, 
  Trash2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { mockEvents, mockCategories } from '../data/mockData';
import { useToast } from '../hooks/use-toast';

const Calendar = () => {
  const [events, setEvents] = useState(mockEvents);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState('month');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const { toast } = useToast();

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    start: new Date(),
    end: new Date(Date.now() + 60 * 60 * 1000), // 1 hour later
    category: 'work',
    color: '#3b82f6'
  });

  const getDayEvents = (date) => {
    return events.filter(event => 
      new Date(event.start).toDateString() === date.toDateString()
    );
  };

  const getWeekEvents = (date) => {
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay());
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    return events.filter(event => {
      const eventDate = new Date(event.start);
      return eventDate >= startOfWeek && eventDate <= endOfWeek;
    });
  };

  const createEvent = () => {
    const event = {
      id: Date.now().toString(),
      ...newEvent,
      start: new Date(newEvent.start),
      end: new Date(newEvent.end)
    };

    setEvents(prev => [...prev, event]);
    setNewEvent({
      title: '',
      description: '',
      start: new Date(),
      end: new Date(Date.now() + 60 * 60 * 1000),
      category: 'work',
      color: '#3b82f6'
    });
    setIsCreateDialogOpen(false);
    
    toast({
      title: "Event Created",
      description: `${event.title} has been added to your calendar.`,
    });
  };

  const updateEvent = () => {
    setEvents(prev => 
      prev.map(event => 
        event.id === editingEvent.id 
          ? { ...editingEvent, start: new Date(editingEvent.start), end: new Date(editingEvent.end) }
          : event
      )
    );
    setEditingEvent(null);
    
    toast({
      title: "Event Updated",
      description: "Event has been successfully updated.",
    });
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(event => event.id !== id));
    toast({
      title: "Event Deleted",
      description: "Event has been removed from your calendar.",
    });
  };

  const formatEventTime = (start, end) => {
    const startTime = new Date(start).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    const endTime = new Date(end).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    return `${startTime} - ${endTime}`;
  };

  const navigateDate = (direction) => {
    setSelectedDate(prev => {
      const newDate = new Date(prev);
      if (view === 'month') {
        newDate.setMonth(prev.getMonth() + direction);
      } else if (view === 'week') {
        newDate.setDate(prev.getDate() + (direction * 7));
      } else {
        newDate.setDate(prev.getDate() + direction);
      }
      return newDate;
    });
  };

  const formatDateHeader = () => {
    if (view === 'month') {
      return selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    } else if (view === 'week') {
      const startOfWeek = new Date(selectedDate);
      startOfWeek.setDate(selectedDate.getDate() - selectedDate.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      return `${startOfWeek.toLocaleDateString()} - ${endOfWeek.toLocaleDateString()}`;
    } else {
      return selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Calendar</h1>
          <p className="text-muted-foreground">Manage your events and schedule</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>New Event</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Event</DialogTitle>
              <DialogDescription>Add a new event to your calendar</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="event-title">Title</Label>
                <Input
                  id="event-title"
                  placeholder="Event title"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="event-description">Description</Label>
                <Textarea
                  id="event-description"
                  placeholder="Event description"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="start-time">Start</Label>
                  <Input
                    id="start-time"
                    type="datetime-local"
                    value={new Date(newEvent.start).toISOString().slice(0, 16)}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, start: new Date(e.target.value) }))}
                  />
                </div>
                <div>
                  <Label htmlFor="end-time">End</Label>
                  <Input
                    id="end-time"
                    type="datetime-local"
                    value={new Date(newEvent.end).toISOString().slice(0, 16)}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, end: new Date(e.target.value) }))}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={newEvent.category} onValueChange={(value) => setNewEvent(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="work">Work</SelectItem>
                    <SelectItem value="personal">Personal</SelectItem>
                    <SelectItem value="health">Health</SelectItem>
                    <SelectItem value="learning">Learning</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={createEvent} className="w-full">
                Create Event
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Calendar View Controls */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="icon" onClick={() => navigateDate(-1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-xl font-semibold">{formatDateHeader()}</h2>
              <Button variant="outline" size="icon" onClick={() => navigateDate(1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Tabs value={view} onValueChange={setView}>
              <TabsList>
                <TabsTrigger value="month">Month</TabsTrigger>
                <TabsTrigger value="week">Week</TabsTrigger>
                <TabsTrigger value="day">Day</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={view} className="w-full">
            <TabsContent value="month">
              <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="p-2 text-center font-medium text-muted-foreground">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 35 }, (_, i) => {
                  const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), i - 6);
                  const dayEvents = getDayEvents(date);
                  const isCurrentMonth = date.getMonth() === selectedDate.getMonth();
                  const isToday = date.toDateString() === new Date().toDateString();
                  
                  return (
                    <div
                      key={i}
                      className={`min-h-24 p-1 border rounded-lg cursor-pointer hover:bg-accent transition-colors ${
                        !isCurrentMonth ? 'text-muted-foreground bg-muted/30' : ''
                      } ${isToday ? 'bg-primary/10 border-primary' : ''}`}
                      onClick={() => setSelectedDate(date)}
                    >
                      <div className="font-medium text-sm">{date.getDate()}</div>
                      <div className="space-y-1 mt-1">
                        {dayEvents.slice(0, 2).map(event => (
                          <div
                            key={event.id}
                            className="text-xs p-1 rounded truncate"
                            style={{ backgroundColor: event.color + '20', color: event.color }}
                          >
                            {event.title}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-xs text-muted-foreground">
                            +{dayEvents.length - 2} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>
            
            <TabsContent value="week">
              <div className="space-y-4">
                {getWeekEvents(selectedDate).length > 0 ? (
                  getWeekEvents(selectedDate).map(event => (
                    <Card key={event.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: event.color }}></div>
                              <div>
                                <h3 className="font-semibold">{event.title}</h3>
                                <p className="text-sm text-muted-foreground">{event.description}</p>
                                <div className="flex items-center space-x-4 mt-1 text-xs text-muted-foreground">
                                  <span className="flex items-center space-x-1">
                                    <CalendarIcon className="h-3 w-3" />
                                    <span>{new Date(event.start).toLocaleDateString()}</span>
                                  </span>
                                  <span className="flex items-center space-x-1">
                                    <Clock className="h-3 w-3" />
                                    <span>{formatEventTime(event.start, event.end)}</span>
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" onClick={() => setEditingEvent(event)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => deleteEvent(event.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <CalendarIcon className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">No events this week</p>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="day">
              <div className="space-y-4">
                {getDayEvents(selectedDate).length > 0 ? (
                  getDayEvents(selectedDate).map(event => (
                    <Card key={event.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3">
                              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: event.color }}></div>
                              <div>
                                <h3 className="font-semibold text-lg">{event.title}</h3>
                                <p className="text-muted-foreground">{event.description}</p>
                                <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                                  <span className="flex items-center space-x-1">
                                    <Clock className="h-4 w-4" />
                                    <span>{formatEventTime(event.start, event.end)}</span>
                                  </span>
                                  <Badge variant="outline">{event.category}</Badge>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" onClick={() => setEditingEvent(event)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => deleteEvent(event.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <CalendarIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No events today</h3>
                    <p className="text-muted-foreground mb-4">Create your first event for today</p>
                    <Button onClick={() => setIsCreateDialogOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Event
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Edit Event Dialog */}
      {editingEvent && (
        <Dialog open={!!editingEvent} onOpenChange={() => setEditingEvent(null)}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Edit Event</DialogTitle>
              <DialogDescription>Update event details</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={editingEvent.title}
                  onChange={(e) => setEditingEvent(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={editingEvent.description}
                  onChange={(e) => setEditingEvent(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="edit-start">Start</Label>
                  <Input
                    id="edit-start"
                    type="datetime-local"
                    value={new Date(editingEvent.start).toISOString().slice(0, 16)}
                    onChange={(e) => setEditingEvent(prev => ({ ...prev, start: new Date(e.target.value) }))}
                  />
                </div>
                <div>
                  <Label htmlFor="edit-end">End</Label>
                  <Input
                    id="edit-end"
                    type="datetime-local"
                    value={new Date(editingEvent.end).toISOString().slice(0, 16)}
                    onChange={(e) => setEditingEvent(prev => ({ ...prev, end: new Date(e.target.value) }))}
                  />
                </div>
              </div>
              <Button onClick={updateEvent} className="w-full">
                Update Event
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Calendar;