import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  BookOpen,
  Target,
  FileText,
  Users,
  MapPin,
  Calendar as CalendarIcon,
} from 'lucide-react';

interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  type: 'class' | 'assignment' | 'quiz' | 'event' | 'study';
  course?: string;
  color: string;
  location?: string;
  description?: string;
}

const events: CalendarEvent[] = [
  { id: 1, title: 'Algebra - Period 3', date: '2024-01-22', time: '9:00 AM - 9:50 AM', type: 'class', course: 'Algebra', color: '#4F46E5', location: 'Room 204' },
  { id: 2, title: 'Fractions Quiz Due', date: '2024-01-22', time: '11:59 PM', type: 'quiz', course: 'Algebra', color: '#EF4444', description: 'Chapters 4-5, 100 points' },
  { id: 3, title: 'Science - Period 4', date: '2024-01-22', time: '10:00 AM - 10:50 AM', type: 'class', course: 'Science', color: '#10B981', location: 'Lab 102' },
  { id: 4, title: 'Pre-Algebra - Period 5', date: '2024-01-22', time: '11:00 AM - 11:50 AM', type: 'class', course: 'Pre-Algebra', color: '#F59E0B', location: 'Room 301' },
  { id: 5, title: 'Study Group - Math', date: '2024-01-22', time: '3:30 PM - 4:30 PM', type: 'study', color: '#8B5CF6', location: 'Library', description: 'Reviewing for quiz with Emma and James' },
  { id: 6, title: 'Linear Equations Worksheet', date: '2024-01-23', time: '11:59 PM', type: 'assignment', course: 'Algebra', color: '#4F46E5', description: '50 points, show all work' },
  { id: 7, title: 'Algebra - Period 3', date: '2024-01-23', time: '9:00 AM - 9:50 AM', type: 'class', course: 'Algebra', color: '#4F46E5', location: 'Room 204' },
  { id: 8, title: 'Water Cycle Lab', date: '2024-01-23', time: '10:00 AM - 10:50 AM', type: 'class', course: 'Science', color: '#10B981', location: 'Lab 102', description: 'Bring lab goggles' },
  { id: 9, title: 'Science Lab Report Due', date: '2024-01-25', time: '11:59 PM', type: 'assignment', course: 'Science', color: '#10B981', description: '150 points' },
  { id: 10, title: 'Pre-Algebra Unit Test', date: '2024-01-26', time: '11:00 AM', type: 'quiz', course: 'Pre-Algebra', color: '#F59E0B', description: '200 points, no calculator' },
  { id: 11, title: 'Geometry - Period 7', date: '2024-01-24', time: '2:00 PM - 2:50 PM', type: 'class', course: 'Geometry', color: '#EF4444', location: 'Room 115' },
  { id: 12, title: 'School Assembly', date: '2024-01-24', time: '1:00 PM - 2:00 PM', type: 'event', color: '#6366F1', location: 'Auditorium', description: 'Monthly student assembly' },
  { id: 13, title: 'Coordinate Plane Project Due', date: '2024-01-28', time: '11:59 PM', type: 'assignment', course: 'Geometry', color: '#EF4444', description: '75 points' },
];

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function StudentCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 22)); // Jan 22, 2024
  const [selectedDate, setSelectedDate] = useState('2024-01-22');
  const [view, setView] = useState<'week' | 'month'>('week');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const getDaysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y: number, m: number) => new Date(y, m, 1).getDay();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const formatDate = (y: number, m: number, d: number) =>
    `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const getEventsForDate = (dateStr: string) =>
    events.filter((e) => e.date === dateStr);

  const selectedEvents = getEventsForDate(selectedDate)
    .sort((a, b) => {
      if (a.time.includes('11:59 PM')) return 1;
      if (b.time.includes('11:59 PM')) return -1;
      return a.time.localeCompare(b.time);
    });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'class': return BookOpen;
      case 'quiz': return Target;
      case 'assignment': return FileText;
      case 'study': return Users;
      default: return CalendarIcon;
    }
  };

  // Week view helpers
  const getWeekDates = () => {
    const selected = new Date(selectedDate);
    const dayOfWeek = selected.getDay();
    const weekStart = new Date(selected);
    weekStart.setDate(selected.getDate() - dayOfWeek);

    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + i);
      return {
        date: d,
        dateStr: formatDate(d.getFullYear(), d.getMonth(), d.getDate()),
        day: daysOfWeek[i],
        dayNum: d.getDate(),
        isToday: d.toDateString() === new Date(2024, 0, 22).toDateString(),
        isSelected: formatDate(d.getFullYear(), d.getMonth(), d.getDate()) === selectedDate,
      };
    });
  };

  const weekDates = getWeekDates();

  const upcomingDeadlines = events
    .filter(e => ['assignment', 'quiz'].includes(e.type))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Calendar</h1>
          <p className="text-muted-foreground mt-1">Your schedule and deadlines at a glance</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5 bg-muted rounded-lg p-0.5">
            <button
              onClick={() => setView('week')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                view === 'week' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setView('month')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                view === 'month' ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground'
              }`}
            >
              Month
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-primary" />
                {monthNames[month]} {year}
              </CardTitle>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={prevMonth}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs h-8"
                  onClick={() => {
                    setCurrentDate(new Date(2024, 0, 22));
                    setSelectedDate('2024-01-22');
                  }}
                >
                  Today
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={nextMonth}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {view === 'month' ? (
                <>
                  {/* Month View */}
                  <div className="grid grid-cols-7 gap-px mb-2">
                    {daysOfWeek.map((d) => (
                      <div key={d} className="text-center text-xs font-medium text-muted-foreground py-2">
                        {d}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-px">
                    {/* Empty cells */}
                    {Array.from({ length: firstDay }, (_, i) => (
                      <div key={`empty-${i}`} className="aspect-square p-1" />
                    ))}

                    {/* Day cells */}
                    {Array.from({ length: daysInMonth }, (_, i) => {
                      const day = i + 1;
                      const dateStr = formatDate(year, month, day);
                      const dayEvents = getEventsForDate(dateStr);
                      const isSelected = dateStr === selectedDate;
                      const isToday = dateStr === '2024-01-22';

                      return (
                        <button
                          key={day}
                          onClick={() => setSelectedDate(dateStr)}
                          className={`aspect-square p-1 rounded-lg transition-all text-sm relative hover:bg-muted/50 ${
                            isSelected ? 'bg-primary/10 ring-2 ring-primary' : ''
                          } ${isToday ? 'font-bold' : ''}`}
                        >
                          <span className={`${isToday ? 'bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center mx-auto text-xs' : ''}`}>
                            {day}
                          </span>
                          {dayEvents.length > 0 && (
                            <div className="flex justify-center gap-0.5 mt-0.5">
                              {dayEvents.slice(0, 3).map((e, j) => (
                                <div key={j} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: e.color }} />
                              ))}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  {/* Week View */}
                  <div className="grid grid-cols-7 gap-2 mb-6">
                    {weekDates.map((wd) => {
                      const dayEvents = getEventsForDate(wd.dateStr);
                      return (
                        <button
                          key={wd.dateStr}
                          onClick={() => setSelectedDate(wd.dateStr)}
                          className={`flex flex-col items-center gap-1 py-3 rounded-xl transition-all ${
                            wd.isSelected
                              ? 'bg-primary text-primary-foreground shadow-md'
                              : wd.isToday
                              ? 'bg-primary/10'
                              : 'hover:bg-muted/50'
                          }`}
                        >
                          <span className="text-xs font-medium opacity-70">{wd.day}</span>
                          <span className="text-lg font-bold">{wd.dayNum}</span>
                          {dayEvents.length > 0 && (
                            <div className="flex gap-0.5">
                              {dayEvents.slice(0, 3).map((e, j) => (
                                <div
                                  key={j}
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{ backgroundColor: wd.isSelected ? '#fff' : e.color }}
                                />
                              ))}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {/* Selected Date Events */}
              <div className="mt-6 border-t pt-6">
                <h3 className="font-semibold text-sm mb-4">
                  {new Date(selectedDate + 'T12:00:00').toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  })}
                  {selectedEvents.length > 0 && (
                    <span className="text-muted-foreground font-normal"> • {selectedEvents.length} events</span>
                  )}
                </h3>

                {selectedEvents.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CalendarIcon className="w-10 h-10 mx-auto mb-2 opacity-40" />
                    <p className="text-sm">No events on this day</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedEvents.map((event) => {
                      const Icon = getTypeIcon(event.type);
                      return (
                        <div
                          key={event.id}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/30 transition-colors"
                          style={{ borderLeftWidth: 3, borderLeftColor: event.color }}
                        >
                          <div
                            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                            style={{ backgroundColor: event.color + '15' }}
                          >
                            <Icon className="w-4 h-4" style={{ color: event.color }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm">{event.title}</p>
                            <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground flex-wrap">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {event.time}
                              </span>
                              {event.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {event.location}
                                </span>
                              )}
                            </div>
                            {event.description && (
                              <p className="text-xs text-muted-foreground mt-1">{event.description}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-4 h-4 text-destructive" />
                Upcoming Deadlines
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingDeadlines.map((event) => (
                  <div key={event.id} className="flex items-start gap-3">
                    <div
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: event.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{event.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {event.course} • {new Date(event.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                    <Badge variant="secondary" className="text-[10px] shrink-0">
                      {event.type === 'quiz' ? '🎯' : '📄'} {event.type}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Color Legend */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Your Courses</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2.5">
                {[
                  { name: 'Algebra', color: '#4F46E5', period: '3rd Period' },
                  { name: 'Science', color: '#10B981', period: '4th Period' },
                  { name: 'Pre-Algebra', color: '#F59E0B', period: '5th Period' },
                  { name: 'Geometry', color: '#EF4444', period: '7th Period' },
                  { name: 'English', color: '#8B5CF6', period: '6th Period' },
                ].map((c) => (
                  <div key={c.name} className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                    <span className="text-sm font-medium flex-1">{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.period}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-muted/30 rounded-xl">
                  <p className="text-2xl font-bold text-primary">15</p>
                  <p className="text-xs text-muted-foreground">Classes</p>
                </div>
                <div className="text-center p-3 bg-muted/30 rounded-xl">
                  <p className="text-2xl font-bold text-warning">4</p>
                  <p className="text-xs text-muted-foreground">Deadlines</p>
                </div>
                <div className="text-center p-3 bg-muted/30 rounded-xl">
                  <p className="text-2xl font-bold text-success">2</p>
                  <p className="text-xs text-muted-foreground">Study Groups</p>
                </div>
                <div className="text-center p-3 bg-muted/30 rounded-xl">
                  <p className="text-2xl font-bold text-purple-500">1</p>
                  <p className="text-xs text-muted-foreground">Events</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}



