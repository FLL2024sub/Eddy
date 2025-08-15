import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

// Simple user system with localStorage
export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [userData, setUserData] = useState(() => {
    if (currentUser) {
      const saved = localStorage.getItem(`userData_${currentUser.id}`);
      return saved ? JSON.parse(saved) : getDefaultUserData();
    }
    return getDefaultUserData();
  });

  // Default empty user data structure
  function getDefaultUserData() {
    return {
      timers: [],
      tasks: [],
      events: [],
      habits: [],
      notes: [],
      stats: {
        tasksCompleted: 0,
        tasksTotal: 0,
        pomodoroSessions: 0,
        totalFocusTime: 0,
        upcomingEvents: 0,
        overdueTransformation: 0,
        focusTimeToday: 0,
        habitsCompleted: 0,
        streak: 0
      },
      achievements: [],
      settings: {
        theme: 'dark',
        fontSize: 'medium',
        notifications: true
      }
    };
  }

  // Auto-login guest user if no user exists
  useEffect(() => {
    if (!currentUser) {
      const guestUser = {
        id: 'guest',
        name: 'Guest User',
        email: 'guest@productivity.hub',
        createdAt: new Date().toISOString()
      };
      loginUser(guestUser);
    }
  }, []);

  // Save user data whenever it changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      localStorage.setItem(`userData_${currentUser.id}`, JSON.stringify(userData));
    }
  }, [currentUser, userData]);

  const loginUser = (user) => {
    setCurrentUser(user);
    const saved = localStorage.getItem(`userData_${user.id}`);
    setUserData(saved ? JSON.parse(saved) : getDefaultUserData());
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setUserData(getDefaultUserData());
    localStorage.removeItem('currentUser');
  };

  const createUser = (userInfo) => {
    const newUser = {
      id: Date.now().toString(),
      ...userInfo,
      createdAt: new Date().toISOString()
    };
    loginUser(newUser);
    return newUser;
  };

  // Data management functions
  const updateUserData = (updates) => {
    setUserData(prev => ({ ...prev, ...updates }));
  };

  const addTimer = (timer) => {
    setUserData(prev => ({
      ...prev,
      timers: [...prev.timers, { ...timer, userId: currentUser.id }]
    }));
  };

  const updateTimer = (id, updates) => {
    setUserData(prev => ({
      ...prev,
      timers: prev.timers.map(timer => 
        timer.id === id ? { ...timer, ...updates } : timer
      )
    }));
  };

  const deleteTimer = (id) => {
    setUserData(prev => ({
      ...prev,
      timers: prev.timers.filter(timer => timer.id !== id)
    }));
  };

  const addTask = (task) => {
    setUserData(prev => ({
      ...prev,
      tasks: [...prev.tasks, { ...task, userId: currentUser.id }],
      stats: { ...prev.stats, tasksTotal: prev.stats.tasksTotal + 1 }
    }));
  };

  const updateTask = (id, updates) => {
    setUserData(prev => {
      const oldTask = prev.tasks.find(t => t.id === id);
      const newTasks = prev.tasks.map(task => 
        task.id === id ? { ...task, ...updates } : task
      );
      
      // Update completion stats
      let newStats = { ...prev.stats };
      if (oldTask && !oldTask.completed && updates.completed) {
        newStats.tasksCompleted += 1;
      } else if (oldTask && oldTask.completed && updates.completed === false) {
        newStats.tasksCompleted = Math.max(0, newStats.tasksCompleted - 1);
      }

      return {
        ...prev,
        tasks: newTasks,
        stats: newStats
      };
    });
  };

  const deleteTask = (id) => {
    setUserData(prev => {
      const task = prev.tasks.find(t => t.id === id);
      return {
        ...prev,
        tasks: prev.tasks.filter(task => task.id !== id),
        stats: {
          ...prev.stats,
          tasksTotal: Math.max(0, prev.stats.tasksTotal - 1),
          tasksCompleted: task && task.completed 
            ? Math.max(0, prev.stats.tasksCompleted - 1)
            : prev.stats.tasksCompleted
        }
      };
    });
  };

  const addEvent = (event) => {
    setUserData(prev => ({
      ...prev,
      events: [...prev.events, { ...event, userId: currentUser.id }]
    }));
  };

  const updateEvent = (id, updates) => {
    setUserData(prev => ({
      ...prev,
      events: prev.events.map(event => 
        event.id === id ? { ...event, ...updates } : event
      )
    }));
  };

  const deleteEvent = (id) => {
    setUserData(prev => ({
      ...prev,
      events: prev.events.filter(event => event.id !== id)
    }));
  };

  const addHabit = (habit) => {
    setUserData(prev => ({
      ...prev,
      habits: [...prev.habits, { ...habit, userId: currentUser.id }]
    }));
  };

  const updateHabit = (id, updates) => {
    setUserData(prev => ({
      ...prev,
      habits: prev.habits.map(habit => 
        habit.id === id ? { ...habit, ...updates } : habit
      )
    }));
  };

  const deleteHabit = (id) => {
    setUserData(prev => ({
      ...prev,
      habits: prev.habits.filter(habit => habit.id !== id)
    }));
  };

  const addNote = (note) => {
    setUserData(prev => ({
      ...prev,
      notes: [...prev.notes, { ...note, userId: currentUser.id }]
    }));
  };

  const updateNote = (id, updates) => {
    setUserData(prev => ({
      ...prev,
      notes: prev.notes.map(note => 
        note.id === id ? { ...note, ...updates } : note
      )
    }));
  };

  const deleteNote = (id) => {
    setUserData(prev => ({
      ...prev,
      notes: prev.notes.filter(note => note.id !== id)
    }));
  };

  const updateStats = (stats) => {
    setUserData(prev => ({
      ...prev,
      stats: { ...prev.stats, ...stats }
    }));
  };

  const value = {
    currentUser,
    userData,
    loginUser,
    logoutUser,
    createUser,
    updateUserData,
    
    // Timer functions
    addTimer,
    updateTimer,
    deleteTimer,
    
    // Task functions
    addTask,
    updateTask,
    deleteTask,
    
    // Event functions
    addEvent,
    updateEvent,
    deleteEvent,
    
    // Habit functions
    addHabit,
    updateHabit,
    deleteHabit,
    
    // Note functions
    addNote,
    updateNote,
    deleteNote,
    
    // Stats functions
    updateStats
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};