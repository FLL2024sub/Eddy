import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Switch } from '../components/ui/switch';
import { Separator } from '../components/ui/separator';
import { Badge } from '../components/ui/badge';
import { 
  Settings as SettingsIcon, 
  Palette, 
  Type, 
  Bell, 
  Zap, 
  Monitor,
  Sun,
  Moon,
  Smartphone
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useSettings } from '../contexts/SettingsContext';
import { useToast } from '../hooks/use-toast';

const Settings = () => {
  const { theme, setTheme, colorScheme, setColorScheme } = useTheme();
  const { fontSize, setFontSize, animations, setAnimations, notifications, setNotifications } = useSettings();
  const { toast } = useToast();

  const handleSettingChange = (setting, value) => {
    toast({
      title: "Setting Updated",
      description: `${setting} has been changed to ${value}`,
    });
  };

  const colorSchemes = [
    { value: 'black', label: 'Black', preview: '#000000' },
    { value: 'blue', label: 'Blue', preview: '#3b82f6' },
    { value: 'green', label: 'Green', preview: '#10b981' },
    { value: 'purple', label: 'Purple', preview: '#8b5cf6' },
    { value: 'red', label: 'Red', preview: '#ef4444' },
    { value: 'orange', label: 'Orange', preview: '#f59e0b' }
  ];

  const fontSizes = [
    { value: 'small', label: 'Small (14px)' },
    { value: 'medium', label: 'Medium (16px)' },
    { value: 'large', label: 'Large (18px)' },
    { value: 'xlarge', label: 'Extra Large (20px)' }
  ];

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-500">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Customize your productivity hub experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Palette className="h-5 w-5" />
              <span>Appearance</span>
            </CardTitle>
            <CardDescription>Customize the look and feel of your workspace</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Theme Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Theme Mode</Label>
              <div className="grid grid-cols-3 gap-3">
                <Button
                  variant={theme === 'light' ? 'default' : 'outline'}
                  className="flex flex-col items-center space-y-2 p-4 h-auto"
                  onClick={() => {
                    setTheme('light');
                    handleSettingChange('Theme', 'Light');
                  }}
                >
                  <Sun className="h-5 w-5" />
                  <span className="text-xs">Light</span>
                </Button>
                <Button
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  className="flex flex-col items-center space-y-2 p-4 h-auto"
                  onClick={() => {
                    setTheme('dark');
                    handleSettingChange('Theme', 'Dark');
                  }}
                >
                  <Moon className="h-5 w-5" />
                  <span className="text-xs">Dark</span>
                </Button>
                <Button
                  variant={theme === 'system' ? 'default' : 'outline'}
                  className="flex flex-col items-center space-y-2 p-4 h-auto"
                  onClick={() => {
                    setTheme('system');
                    handleSettingChange('Theme', 'System');
                  }}
                >
                  <Monitor className="h-5 w-5" />
                  <span className="text-xs">System</span>
                </Button>
              </div>
            </div>

            <Separator />

            {/* Color Scheme */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Color Scheme</Label>
              <div className="grid grid-cols-3 gap-3">
                {colorSchemes.map((scheme) => (
                  <Button
                    key={scheme.value}
                    variant={colorScheme === scheme.value ? 'default' : 'outline'}
                    className="flex items-center space-x-2 justify-start p-4 h-auto"
                    onClick={() => {
                      setColorScheme(scheme.value);
                      handleSettingChange('Color Scheme', scheme.label);
                    }}
                  >
                    <div 
                      className="w-4 h-4 rounded-full border"
                      style={{ backgroundColor: scheme.preview }}
                    ></div>
                    <span className="text-xs">{scheme.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            <Separator />

            {/* Font Size */}
            <div className="space-y-3">
              <Label htmlFor="font-size" className="text-sm font-medium">Font Size</Label>
              <Select value={fontSize} onValueChange={(value) => {
                setFontSize(value);
                handleSettingChange('Font Size', value);
              }}>
                <SelectTrigger id="font-size">
                  <Type className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {fontSizes.map((size) => (
                    <SelectItem key={size.value} value={size.value}>
                      {size.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Behavior Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <SettingsIcon className="h-5 w-5" />
              <span>Behavior</span>
            </CardTitle>
            <CardDescription>Control how the application behaves</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Animations */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium flex items-center space-x-2">
                  <Zap className="h-4 w-4" />
                  <span>Animations</span>
                </Label>
                <p className="text-xs text-muted-foreground">Enable smooth transitions and animations</p>
              </div>
              <Switch
                checked={animations}
                onCheckedChange={(checked) => {
                  setAnimations(checked);
                  handleSettingChange('Animations', checked ? 'Enabled' : 'Disabled');
                }}
              />
            </div>

            <Separator />

            {/* Notifications */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium flex items-center space-x-2">
                  <Bell className="h-4 w-4" />
                  <span>Notifications</span>
                </Label>
                <p className="text-xs text-muted-foreground">Receive notifications for timer completions and reminders</p>
              </div>
              <Switch
                checked={notifications}
                onCheckedChange={(checked) => {
                  setNotifications(checked);
                  handleSettingChange('Notifications', checked ? 'Enabled' : 'Disabled');
                }}
              />
            </div>

            <Separator />

            {/* Auto-save */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Auto-save</Label>
                <p className="text-xs text-muted-foreground">Automatically save changes as you work</p>
              </div>
              <Switch defaultChecked />
            </div>

            <Separator />

            {/* Focus Mode */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-sm font-medium">Focus Mode</Label>
                <p className="text-xs text-muted-foreground">Hide distracting elements during timer sessions</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Data & Privacy */}
        <Card>
          <CardHeader>
            <CardTitle>Data & Privacy</CardTitle>
            <CardDescription>Manage your data and privacy preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              Export Data
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Import Data
            </Button>
            <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
              Clear All Data
            </Button>
          </CardContent>
        </Card>

        {/* About */}
        <Card>
          <CardHeader>
            <CardTitle>About</CardTitle>
            <CardDescription>Information about this productivity hub</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm font-medium">Version</span>
              <Badge variant="secondary">1.0.0</Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">Last Updated</span>
              <span className="text-sm text-muted-foreground">January 2025</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">License</span>
              <span className="text-sm text-muted-foreground">MIT</span>
            </div>
            <Separator />
            <Button variant="outline" className="w-full">
              Check for Updates
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Current Settings Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Current Configuration</CardTitle>
          <CardDescription>Your current settings at a glance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-sm font-medium">Theme</p>
              <Badge variant="outline">{theme}</Badge>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Color</p>
              <Badge variant="outline">{colorScheme}</Badge>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Font Size</p>
              <Badge variant="outline">{fontSize}</Badge>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium">Animations</p>
              <Badge variant={animations ? 'default' : 'secondary'}>
                {animations ? 'On' : 'Off'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;