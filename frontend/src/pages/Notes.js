import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Plus, 
  Search,
  FileText,
  BookOpen,
  PenTool,
  Tag,
  Calendar,
  Star,
  Archive,
  Trash2,
  Edit,
  Download,
  Upload,
  Lightbulb,
  Zap,
  Heart,
  Coffee
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Notes = () => {
  const [notes, setNotes] = useState([
    {
      id: '1',
      title: 'Project Ideas',
      content: 'Some brilliant ideas for the next project:\n- AI-powered task scheduler\n- Voice-controlled timer\n- Habit tracking with gamification\n\nThese could really improve productivity!',
      type: 'idea',
      tags: ['project', 'ai', 'productivity'],
      createdAt: new Date('2025-01-10'),
      updatedAt: new Date('2025-01-10'),
      favorite: true,
      archived: false
    },
    {
      id: '2',
      title: 'Daily Reflection - Jan 14',
      content: 'Today was productive. Completed 3 pomodoro sessions and finished the design mockups. Feeling grateful for the progress made.\n\nTomorrow\'s focus: Backend implementation.',
      type: 'journal',
      tags: ['reflection', 'gratitude', 'progress'],
      createdAt: new Date('2025-01-14'),
      updatedAt: new Date('2025-01-14'),
      favorite: false,
      archived: false
    },
    {
      id: '3',
      title: 'Meeting Notes - Team Sync',
      content: 'Key points from today\'s team meeting:\n1. New feature roadmap approved\n2. Design review scheduled for Friday\n3. Backend API deadline moved to next week\n\nAction items:\n- Update user stories\n- Prepare demo',
      type: 'meeting',
      tags: ['meeting', 'team', 'roadmap'],
      createdAt: new Date('2025-01-12'),
      updatedAt: new Date('2025-01-12'),
      favorite: false,
      archived: false
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const fileInputRef = useRef(null);
  
  const [newNote, setNewNote] = useState({
    title: '',
    content: '',
    type: 'note',
    tags: ''
  });

  const { toast } = useToast();

  const noteTypes = [
    { value: 'note', label: 'Quick Note', icon: FileText, color: 'bg-blue-500' },
    { value: 'journal', label: 'Journal Entry', icon: BookOpen, color: 'bg-purple-500' },
    { value: 'idea', label: 'Idea', icon: Lightbulb, color: 'bg-yellow-500' },
    { value: 'meeting', label: 'Meeting Notes', icon: Coffee, color: 'bg-green-500' }
  ];

  const journalPrompts = [
    'What went well today?',
    'What did I learn today?',
    'What am I grateful for?',
    'What challenges did I overcome?',
    'What would I do differently?',
    'What are my priorities for tomorrow?'
  ];

  const getAllTags = () => {
    const tagSet = new Set();
    notes.forEach(note => {
      note.tags.forEach(tag => tagSet.add(tag));
    });
    return Array.from(tagSet);
  };

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag === 'all' || note.tags.includes(selectedTag);
    const matchesType = selectedType === 'all' || note.type === selectedType;
    const notArchived = !note.archived;
    
    return matchesSearch && matchesTag && matchesType && notArchived;
  });

  const createNote = () => {
    const note = {
      id: Date.now().toString(),
      title: newNote.title || `${noteTypes.find(t => t.value === newNote.type)?.label} - ${new Date().toLocaleDateString()}`,
      content: newNote.content,
      type: newNote.type,
      tags: newNote.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      createdAt: new Date(),
      updatedAt: new Date(),
      favorite: false,
      archived: false
    };

    setNotes(prev => [note, ...prev]);
    setNewNote({ title: '', content: '', type: 'note', tags: '' });
    setIsCreateDialogOpen(false);
    
    toast({
      title: "Note Created!",
      description: `${note.title} has been saved.`,
    });
  };

  const updateNote = () => {
    setNotes(prev => 
      prev.map(note => 
        note.id === editingNote.id 
          ? { 
              ...editingNote, 
              updatedAt: new Date(),
              tags: typeof editingNote.tags === 'string' 
                ? editingNote.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
                : editingNote.tags
            }
          : note
      )
    );
    setEditingNote(null);
    
    toast({
      title: "Note Updated",
      description: "Your changes have been saved.",
    });
  };

  const toggleFavorite = (id) => {
    setNotes(prev => 
      prev.map(note => 
        note.id === id 
          ? { ...note, favorite: !note.favorite }
          : note
      )
    );
  };

  const archiveNote = (id) => {
    setNotes(prev => 
      prev.map(note => 
        note.id === id 
          ? { ...note, archived: true }
          : note
      )
    );
    toast({
      title: "Note Archived",
      description: "Note moved to archive.",
    });
  };

  const deleteNote = (id) => {
    setNotes(prev => prev.filter(note => note.id !== id));
    toast({
      title: "Note Deleted",
      description: "Note has been permanently deleted.",
    });
  };

  const exportNotes = () => {
    const dataStr = JSON.stringify(notes, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `notes-export-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast({
      title: "Notes Exported",
      description: "Your notes have been downloaded as JSON.",
    });
  };

  const importNotes = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedNotes = JSON.parse(e.target.result);
          setNotes(prev => [...importedNotes, ...prev]);
          toast({
            title: "Notes Imported",
            description: `Imported ${importedNotes.length} notes successfully.`,
          });
        } catch (error) {
          toast({
            title: "Import Failed",
            description: "Invalid file format. Please select a valid JSON file.",
          });
        }
      };
      reader.readAsText(file);
    }
  };

  const startJournaling = () => {
    const todayEntry = {
      title: `Daily Journal - ${new Date().toLocaleDateString()}`,
      content: `${journalPrompts[Math.floor(Math.random() * journalPrompts.length)]}\n\n`,
      type: 'journal',
      tags: 'reflection,daily'
    };
    setNewNote(todayEntry);
    setIsCreateDialogOpen(true);
  };

  const getTypeIcon = (type) => {
    const noteType = noteTypes.find(t => t.value === type);
    return noteType ? noteType.icon : FileText;
  };

  const getTypeColor = (type) => {
    const noteType = noteTypes.find(t => t.value === type);
    return noteType ? noteType.color : 'bg-gray-500';
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notes & Journal</h1>
          <p className="text-muted-foreground">Capture thoughts, ideas, and reflections</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" onClick={exportNotes}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={importNotes}
            className="hidden"
          />
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center space-x-2">
                <Plus className="h-4 w-4" />
                <span>New Note</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Note</DialogTitle>
                <DialogDescription>Write down your thoughts, ideas, or journal entries</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="note-title">Title</Label>
                  <Input
                    id="note-title"
                    placeholder="Enter note title..."
                    value={newNote.title}
                    onChange={(e) => setNewNote(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="note-type">Type</Label>
                    <Select value={newNote.type} onValueChange={(value) => setNewNote(prev => ({ ...prev, type: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {noteTypes.map((type) => {
                          const IconComponent = type.icon;
                          return (
                            <SelectItem key={type.value} value={type.value}>
                              <div className="flex items-center space-x-2">
                                <IconComponent className="h-4 w-4" />
                                <span>{type.label}</span>
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="note-tags">Tags (comma-separated)</Label>
                    <Input
                      id="note-tags"
                      placeholder="work, ideas, important"
                      value={newNote.tags}
                      onChange={(e) => setNewNote(prev => ({ ...prev, tags: e.target.value }))}
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="note-content">Content</Label>
                  <Textarea
                    id="note-content"
                    placeholder="Start writing..."
                    value={newNote.content}
                    onChange={(e) => setNewNote(prev => ({ ...prev, content: e.target.value }))}
                    className="min-h-[200px]"
                  />
                </div>
                <Button onClick={createNote} className="w-full">
                  Create Note
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Start writing with these helpful shortcuts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-16 flex flex-col space-y-2" onClick={startJournaling}>
              <BookOpen className="h-5 w-5" />
              <span className="text-sm">Daily Journal</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-16 flex flex-col space-y-2"
              onClick={() => {
                setNewNote({ title: '', content: '', type: 'idea', tags: 'brainstorm' });
                setIsCreateDialogOpen(true);
              }}
            >
              <Lightbulb className="h-5 w-5" />
              <span className="text-sm">Capture Idea</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-16 flex flex-col space-y-2"
              onClick={() => {
                setNewNote({ title: '', content: '', type: 'meeting', tags: 'meeting' });
                setIsCreateDialogOpen(true);
              }}
            >
              <Coffee className="h-5 w-5" />
              <span className="text-sm">Meeting Notes</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-16 flex flex-col space-y-2"
              onClick={() => {
                setNewNote({ title: '', content: '', type: 'note', tags: 'quick' });
                setIsCreateDialogOpen(true);
              }}
            >
              <PenTool className="h-5 w-5" />
              <span className="text-sm">Quick Note</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {noteTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedTag} onValueChange={setSelectedTag}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="All Tags" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tags</SelectItem>
                {getAllTags().map((tag) => (
                  <SelectItem key={tag} value={tag}>
                    #{tag}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => {
            const IconComponent = getTypeIcon(note.type);
            const typeColor = getTypeColor(note.type);
            
            return (
              <Card key={note.id} className="hover:shadow-lg transition-all duration-300 group">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 rounded ${typeColor} flex items-center justify-center`}>
                        <IconComponent className="h-4 w-4 text-white" />
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {note.type}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(note.id)}
                      className={note.favorite ? 'text-yellow-500' : 'text-muted-foreground'}
                    >
                      <Star className={`h-4 w-4 ${note.favorite ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{note.title}</CardTitle>
                  <CardDescription className="text-xs">
                    {note.createdAt.toLocaleDateString()} • {note.updatedAt.toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm text-muted-foreground line-clamp-4">
                    {note.content}
                  </div>
                  
                  {/* Tags */}
                  {note.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {note.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                      {note.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{note.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex space-x-1">
                      <Button size="sm" variant="outline" onClick={() => setEditingNote({
                        ...note,
                        tags: note.tags.join(', ')
                      })}>
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => archiveNote(note.id)}>
                        <Archive className="h-3 w-3" />
                      </Button>
                    </div>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => deleteNote(note.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <div className="col-span-full">
            <Card>
              <CardContent className="text-center py-12">
                <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No notes found</h3>
                <p className="text-muted-foreground mb-6">
                  {notes.length === 0 
                    ? "Start capturing your thoughts and ideas"
                    : "Try adjusting your search or filters"
                  }
                </p>
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Note
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Edit Note Dialog */}
      {editingNote && (
        <Dialog open={!!editingNote} onOpenChange={() => setEditingNote(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Note</DialogTitle>
              <DialogDescription>Update your note content</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={editingNote.title}
                  onChange={(e) => setEditingNote(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="edit-tags">Tags (comma-separated)</Label>
                <Input
                  id="edit-tags"
                  value={editingNote.tags}
                  onChange={(e) => setEditingNote(prev => ({ ...prev, tags: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="edit-content">Content</Label>
                <Textarea
                  id="edit-content"
                  value={editingNote.content}
                  onChange={(e) => setEditingNote(prev => ({ ...prev, content: e.target.value }))}
                  className="min-h-[200px]"
                />
              </div>
              <Button onClick={updateNote} className="w-full">
                Update Note
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Notes;