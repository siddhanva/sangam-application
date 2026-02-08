import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
<<<<<<< HEAD
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import SangamLogo from '@/components/SangamLogo';
=======
import sangamLogo from '@/assets/sangam-logo.png';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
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
  Bell,
  Home,
  BookOpen,
  ClipboardList,
  User,
  Settings,
  LogOut,
<<<<<<< HEAD
  MessageSquare,
  FileText,
  Calendar,
} from 'lucide-react';
import { studentNotifications, courses } from '@/data/dummyData';
import AIChatbot from '@/components/AIChatbot';

const navItems = [
  { path: '/student/dashboard', label: 'Home', icon: Home },
  { path: '/student/assignments', label: 'Assignments', icon: FileText },
  { path: '/student/calendar', label: 'Calendar', icon: Calendar },
  { path: '/student/grades', label: 'Grades', icon: ClipboardList },
  { path: '/student/messages', label: 'Messages', icon: MessageSquare },
=======
} from 'lucide-react';
import { studentNotifications, courses } from '@/data/dummyData';

const navItems = [
  { path: '/student/dashboard', label: 'Home', icon: Home },
  { path: '/student/grades', label: 'Grades', icon: ClipboardList },
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
  { path: '/student/profile', label: 'Profile', icon: User },
];

export default function StudentLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const unreadNotifications = studentNotifications.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      {/* Top Navigation */}
<<<<<<< HEAD
      <header className="sticky top-0 z-50 w-full bg-card/80 backdrop-blur-xl border-b border-border/40 shadow-sm">
        <div className="flex h-16 items-center px-4 lg:px-8">
          {/* Logo */}
          <Link to="/student/dashboard" className="flex items-center mr-8 group">
            <SangamLogo className="h-9 transition-transform duration-200 group-hover:scale-[1.03] text-lg" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 flex-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname.startsWith(path)
                    ? 'text-primary bg-primary/8'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {path.includes('messages') && (
                  <span className="w-2 h-2 bg-primary rounded-full" />
                )}
                {location.pathname.startsWith(path) && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex-1 lg:hidden" />

          {/* Right section */}
          <div className="flex items-center gap-1.5">
            {/* Notifications */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-lg hover:bg-muted/60">
                  <Bell className="w-[18px] h-[18px]" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse-soft">
=======
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="flex h-16 items-center px-4 lg:px-6">
          {/* Logo */}
          <Link to="/student/dashboard" className="flex items-center gap-2 mr-6">
            <img src={sangamLogo} alt="Sangam" className="h-8" />
          </Link>

          {/* Course Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Mrs. Johnson - Algebra</span>
                <span className="sm:hidden">Algebra</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              {courses.map((course) => (
                <DropdownMenuItem
                  key={course.id}
                  onClick={() => navigate(`/student/class/${course.id}`)}
                  className="flex items-center gap-3"
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: course.color }}
                  />
                  <div>
                    <p className="font-medium">{course.name}</p>
                    <p className="text-xs text-muted-foreground">{course.teacher}</p>
                  </div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex-1" />

          {/* Right section */}
          <div className="flex items-center gap-2">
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
                  {studentNotifications.map((notification) => (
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
                <DropdownMenuItem onClick={() => navigate('/student/profile')} className="py-2.5">
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="py-2.5">
=======
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-4 py-3 border-b">
                  <p className="font-medium">{user?.name}</p>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuItem onClick={() => navigate('/student/profile')}>
                  <User className="w-4 h-4 mr-2" />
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
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Mobile Bottom Navigation */}
<<<<<<< HEAD
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-xl border-t border-border/40 z-50">
        <div className="flex items-center justify-around py-2">
          {navItems.filter((_, i) => i < 5).map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 ${
                location.pathname.startsWith(path)
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className={`w-5 h-5 ${location.pathname.startsWith(path) ? 'scale-110' : ''} transition-transform`} />
              <span className="text-[10px] font-medium">{label}</span>
=======
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t z-50">
        <div className="flex items-center justify-around py-2">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                location.pathname === path
                  ? 'text-primary'
                  : 'text-muted-foreground'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
            </Link>
          ))}
        </div>
      </nav>
<<<<<<< HEAD

      {/* AI Chatbot */}
      <AIChatbot />
=======
>>>>>>> 7bdc6b1d0ded3d5c01d7fbc0d7aeaf2a80360b29
    </div>
  );
}
