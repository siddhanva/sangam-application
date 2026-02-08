<<<<<<< HEAD
import { useState } from 'react';
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
<<<<<<< HEAD
import { Badge } from '@/components/ui/badge';
import { Camera, Mail, User, GraduationCap, Lock, Bell, Accessibility, Shield, Award, Flame, BookOpen, Target, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function StudentProfile() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    toast({
      title: "Settings Saved",
      description: "Your profile has been updated successfully.",
    });
    setSaving(false);
  };

  const handlePasswordUpdate = async () => {
    toast({
      title: "Password Updated",
      description: "Your password has been changed successfully.",
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">Profile & Settings</h1>

      {/* Profile Card */}
      <Card className="mb-8 overflow-hidden">
        <div className="bg-gradient-to-r from-primary/10 via-purple-500/5 to-transparent p-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
=======
import { Camera, Mail, User, GraduationCap, Lock, Bell, Accessibility } from 'lucide-react';

export default function StudentProfile() {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-6 py-8">
      <h1 className="text-3xl font-bold mb-8">Profile & Settings</h1>

      {/* Profile Card */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
            <div className="relative">
              <img
                src={user?.avatar}
                alt={user?.name}
<<<<<<< HEAD
                className="w-24 h-24 rounded-full object-cover ring-4 ring-background shadow-lg"
              />
              <Button
                size="icon"
                className="absolute -bottom-1 -right-1 rounded-full w-8 h-8 shadow-md"
                onClick={() => toast({ title: "Upload Photo", description: "Photo upload dialog would open here." })}
=======
                className="w-24 h-24 rounded-full object-cover"
              />
              <Button
                size="icon"
                className="absolute -bottom-1 -right-1 rounded-full w-8 h-8"
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>
<<<<<<< HEAD
            <div className="text-center sm:text-left flex-1">
              <h2 className="text-xl font-semibold">{user?.name}</h2>
              <p className="text-muted-foreground">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2 justify-center sm:justify-start flex-wrap">
                <Badge variant="secondary" className="flex items-center gap-1">
                  <GraduationCap className="w-3 h-3" />
                  8th Grade
                </Badge>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Flame className="w-3 h-3 text-orange-500" />
                  5-Day Streak
                </Badge>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Award className="w-3 h-3 text-warning" />
                  B+ Average
                </Badge>
              </div>
            </div>
            {/* Stats */}
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold">12</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">87%</p>
                <p className="text-xs text-muted-foreground">Avg Score</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-muted-foreground">Courses</p>
              </div>
            </div>
          </div>
        </div>

        <CardContent className="p-6">
=======
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-semibold">{user?.name}</h2>
              <p className="text-muted-foreground">{user?.email}</p>
            </div>
          </div>

>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name
                </Label>
<<<<<<< HEAD
                <Input defaultValue={user?.name} />
=======
                <Input value={user?.name} disabled />
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Label>
<<<<<<< HEAD
                <Input defaultValue={user?.email} />
=======
                <Input value={user?.email} disabled />
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  Grade Level
                </Label>
                <Input value="8th Grade" disabled />
              </div>
              <div className="space-y-2">
                <Label>Student ID</Label>
                <Input value="STU-2024-0101" disabled />
              </div>
            </div>
<<<<<<< HEAD
            <Button onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card className="mb-8">
        <CardHeader>
<<<<<<< HEAD
          <CardTitle className="flex items-center gap-2 text-base">
=======
          <CardTitle className="flex items-center gap-2">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
            <Lock className="w-5 h-5" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Current Password</Label>
              <Input type="password" placeholder="••••••••" />
            </div>
<<<<<<< HEAD
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label>Confirm New Password</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
            </div>
            <Button variant="outline" onClick={handlePasswordUpdate}>Update Password</Button>
=======
            <div className="space-y-2">
              <Label>New Password</Label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="space-y-2">
              <Label>Confirm New Password</Label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <Button>Update Password</Button>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="mb-8">
        <CardHeader>
<<<<<<< HEAD
          <CardTitle className="flex items-center gap-2 text-base">
=======
          <CardTitle className="flex items-center gap-2">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
            <Bell className="w-5 h-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
<<<<<<< HEAD
              <p className="font-medium text-sm">Email Notifications</p>
=======
              <p className="font-medium">Email Notifications</p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              <p className="text-sm text-muted-foreground">
                Receive emails about new assignments and grades
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
<<<<<<< HEAD
              <p className="font-medium text-sm">Due Date Reminders</p>
=======
              <p className="font-medium">Due Date Reminders</p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              <p className="text-sm text-muted-foreground">
                Get reminded 24 hours before assignments are due
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
<<<<<<< HEAD
              <p className="font-medium text-sm">Grade Posted Alerts</p>
=======
              <p className="font-medium">Grade Posted Alerts</p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              <p className="text-sm text-muted-foreground">
                Notify me when new grades are posted
              </p>
            </div>
            <Switch defaultChecked />
          </div>
<<<<<<< HEAD
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">Weekly Summary</p>
              <p className="text-sm text-muted-foreground">
                Get a weekly summary of your progress
              </p>
            </div>
            <Switch />
          </div>
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
        </CardContent>
      </Card>

      {/* Accessibility Settings */}
      <Card>
        <CardHeader>
<<<<<<< HEAD
          <CardTitle className="flex items-center gap-2 text-base">
=======
          <CardTitle className="flex items-center gap-2">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
            <Accessibility className="w-5 h-5" />
            Accessibility
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
<<<<<<< HEAD
              <p className="font-medium text-sm">Large Text</p>
=======
              <p className="font-medium">Large Text</p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              <p className="text-sm text-muted-foreground">
                Increase font size for easier reading
              </p>
            </div>
            <Switch />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
<<<<<<< HEAD
              <p className="font-medium text-sm">High Contrast</p>
=======
              <p className="font-medium">High Contrast</p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              <p className="text-sm text-muted-foreground">
                Use higher contrast colors
              </p>
            </div>
            <Switch />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
<<<<<<< HEAD
              <p className="font-medium text-sm">Reduce Motion</p>
=======
              <p className="font-medium">Reduce Motion</p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              <p className="text-sm text-muted-foreground">
                Minimize animations and transitions
              </p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
