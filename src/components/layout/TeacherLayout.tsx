import { useState } from 'react';
<<<<<<< HEAD
=======
import sangamLogo from '@/assets/sangam-logo.png';
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
<<<<<<< HEAD
import SangamLogo from '@/components/SangamLogo';
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
<<<<<<< HEAD
=======
  GraduationCap,
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
  Search,
  Bell,
  LayoutDashboard,
  BookOpen,
  Library,
  BarChart3,
  ClipboardList,
<<<<<<< HEAD
  Settings,
  LogOut,
  Users,
  MessageSquare,
  ShieldAlert,
} from 'lucide-react';
import { teacherNotifications } from '@/data/dummyData';
import AIChatbot from '@/components/AIChatbot';
=======
  MessageSquare,
  Settings,
  LogOut,
  Plus,
  FileText,
  Users,
} from 'lucide-react';
import { teacherNotifications } from '@/data/dummyData';
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29

const navItems = [
  { path: '/teacher/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/teacher/courses', label: 'My Courses', icon: BookOpen },
  { path: '/teacher/library', label: 'Lesson Library', icon: Library },
  { path: '/teacher/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/teacher/gradebook', label: 'Gradebook', icon: ClipboardList },
  { path: '/teacher/messages', label: 'Messages', icon: MessageSquare },
];

export default function TeacherLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
<<<<<<< HEAD
=======
  const [showFabMenu, setShowFabMenu] = useState(false);
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29

  const unreadNotifications = teacherNotifications.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getPageTitle = () => {
    const current = navItems.find(item => location.pathname.startsWith(item.path));
    return current?.label || 'Sangam';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
<<<<<<< HEAD
      <header className="sticky top-0 z-50 w-full bg-card/80 backdrop-blur-xl border-b border-border/40 shadow-sm">
        <div className="flex h-16 items-center px-4 lg:px-8">
          {/* Logo */}
          <Link to="/teacher/dashboard" className="flex items-center mr-8 group">
            <SangamLogo className="h-9 transition-transform duration-200 group-hover:scale-[1.03] text-lg" />
=======
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="flex h-16 items-center px-4 lg:px-6">
          {/* Logo */}
          <Link to="/teacher/dashboard" className="flex items-center gap-2 mr-6">
            <img src={sangamLogo} alt="Sangam" className="h-8" />
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
          </Link>

          {/* Page Title - Mobile */}
          <h1 className="text-lg font-semibold lg:hidden">{getPageTitle()}</h1>

          {/* Navigation - Desktop */}
<<<<<<< HEAD
          <nav className="hidden lg:flex items-center gap-0.5 flex-1">
=======
          <nav className="hidden lg:flex items-center gap-1 flex-1">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
<<<<<<< HEAD
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname.startsWith(path)
                    ? 'text-primary bg-primary/8'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
=======
                className={`nav-link flex items-center gap-2 ${
                  location.pathname.startsWith(path) ? 'active' : ''
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
<<<<<<< HEAD
                {location.pathname.startsWith(path) && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-full" />
                )}
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              </Link>
            ))}
          </nav>

          {/* Search */}
<<<<<<< HEAD
          <div className="hidden md:flex items-center mx-4 flex-1 max-w-sm">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search lessons, students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 bg-muted/40 border-border/50 rounded-lg text-sm focus-visible:ring-1 focus-visible:ring-primary/30 focus-visible:bg-background transition-colors"
=======
          <div className="hidden md:flex items-center mx-4 flex-1 max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search lessons, students, courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-muted/50 border-0 focus-visible:ring-1"
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              />
            </div>
          </div>

          {/* Right section */}
<<<<<<< HEAD
          <div className="flex items-center gap-1.5 ml-auto">
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-lg hover:bg-muted/60">
                  <Bell className="w-[18px] h-[18px]" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse-soft">
=======
          <div className="flex items-center gap-2 ml-auto">
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                      {unreadNotifications}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
<<<<<<< HEAD
              <DropdownMenuContent align="end" className="w-80 rounded-xl shadow-medium">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                  <h3 className="font-semibold text-sm">Notifications</h3>
                  <Button variant="ghost" size="sm" className="text-xs h-7 text-primary hover:text-primary">
=======
              <DropdownMenuContent align="end" className="w-80">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                  <h3 className="font-semibold">Notifications</h3>
                  <Button variant="ghost" size="sm" className="text-xs">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                    Mark all as read
                  </Button>
                </div>
                <div className="max-h-[400px] overflow-y-auto">
                  {teacherNotifications.map((notification) => (
                    <DropdownMenuItem
                      key={notification.id}
                      className={`flex flex-col items-start gap-1 p-4 cursor-pointer ${
<<<<<<< HEAD
                        !notification.read ? 'bg-primary/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3 w-full">
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          !notification.read ? 'bg-primary' : 'bg-transparent'
                        }`} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{notification.title}</p>
                          <p className="text-sm text-muted-foreground line-clamp-2">{notification.message}</p>
=======
                        !notification.read ? 'bg-muted/50' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3 w-full">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          !notification.read ? 'bg-primary' : 'bg-transparent'
                        }`} />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{notification.title}</p>
                          <p className="text-sm text-muted-foreground">{notification.message}</p>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                          <p className="text-xs text-muted-foreground mt-1">{notification.timestamp}</p>
                        </div>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

<<<<<<< HEAD
            {/* Divider */}
            <div className="hidden sm:block w-px h-6 bg-border/60 mx-1" />

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2.5 px-2 h-9 rounded-lg hover:bg-muted/60">
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-border/50"
=======
            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 px-2">
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="w-8 h-8 rounded-full object-cover"
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                  />
                  <span className="hidden sm:inline text-sm font-medium">{user?.name}</span>
                </Button>
              </DropdownMenuTrigger>
<<<<<<< HEAD
              <DropdownMenuContent align="end" className="w-56 rounded-xl shadow-medium">
                <div className="px-4 py-3 border-b">
                  <p className="font-medium text-sm">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuItem className="py-2.5">
                  <Users className="w-4 h-4 mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5" onClick={() => navigate('/teacher/safety')}>
                  <ShieldAlert className="w-4 h-4 mr-2" />
                  Safety Dashboard
                  <span className="ml-auto w-5 h-5 bg-orange-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    2
                  </span>
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5">
=======
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-4 py-3 border-b">
                  <p className="font-medium">{user?.name}</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuItem>
                  <Users className="w-4 h-4 mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
<<<<<<< HEAD
                <DropdownMenuItem onClick={handleLogout} className="text-destructive py-2.5">
=======
                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Navigation */}
<<<<<<< HEAD
        <nav className="lg:hidden flex items-center gap-1 px-4 pb-3 overflow-x-auto scrollbar-hide">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                location.pathname.startsWith(path)
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
=======
        <nav className="lg:hidden flex items-center gap-1 px-4 pb-3 overflow-x-auto">
          {navItems.slice(0, 5).map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${
                location.pathname.startsWith(path)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

<<<<<<< HEAD
      {/* AI Chatbot */}
      <AIChatbot />
=======
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <DropdownMenu open={showFabMenu} onOpenChange={setShowFabMenu}>
          <DropdownMenuTrigger asChild>
            <button className="floating-action-button">
              <Plus className={`w-6 h-6 transition-transform duration-200 ${showFabMenu ? 'rotate-45' : ''}`} />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="top" className="w-48 mb-2">
            <DropdownMenuItem onClick={() => navigate('/teacher/library')}>
              <Library className="w-4 h-4 mr-2" />
              Browse Library
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileText className="w-4 h-4 mr-2" />
              Create Lesson
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ClipboardList className="w-4 h-4 mr-2" />
              Create Assignment
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
    </div>
  );
}
