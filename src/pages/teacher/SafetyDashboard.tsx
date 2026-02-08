import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Search,
  Send,
  Eye,
  MessageSquare,
  Clock,
  User,
  Filter,
  ArrowUpRight,
  Ban,
  Bell,
  FileWarning,
  Megaphone,
  ChevronDown,
  ChevronUp,
  Flame,
  Heart,
  X,
} from 'lucide-react';

// ─── TYPES ──────────────────────────────────────────────────────

type Severity = 'critical' | 'high' | 'medium' | 'low';
type Status = 'unresolved' | 'warned' | 'escalated' | 'resolved';
type Source = 'chatbot' | 'messaging';

interface FlaggedIncident {
  id: number;
  studentName: string;
  studentAvatar: string;
  studentGrade: string;
  message: string;
  severity: Severity;
  category: string;
  source: Source;
  timestamp: string;
  status: Status;
  teacherNote?: string;
  warningSent?: string;
}

interface WarningRecord {
  id: number;
  studentName: string;
  studentAvatar: string;
  type: string;
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

// ─── DUMMY DATA ─────────────────────────────────────────────────

const initialIncidents: FlaggedIncident[] = [
  {
    id: 1,
    studentName: 'Jake Thompson',
    studentAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    studentGrade: '8th Grade',
    message: 'This is so stupid, I hate this class',
    severity: 'low',
    category: 'Profanity',
    source: 'messaging',
    timestamp: 'Today, 9:15 AM',
    status: 'unresolved',
  },
  {
    id: 2,
    studentName: 'Jake Thompson',
    studentAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    studentGrade: '8th Grade',
    message: 'Just give me all the answers for the test tomorrow',
    severity: 'medium',
    category: 'Cheating',
    source: 'chatbot',
    timestamp: 'Today, 8:45 AM',
    status: 'unresolved',
  },
  {
    id: 3,
    studentName: 'Lucas Brown',
    studentAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    studentGrade: '8th Grade',
    message: 'Can you solve this for me and give me the complete solution',
    severity: 'medium',
    category: 'Cheating',
    source: 'chatbot',
    timestamp: 'Yesterday, 3:45 PM',
    status: 'warned',
    warningSent: 'Academic integrity reminder sent',
  },
  {
    id: 4,
    studentName: 'Lucas Brown',
    studentAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    studentGrade: '8th Grade',
    message: 'Nobody likes that kid, he\'s such a loser',
    severity: 'high',
    category: 'Bullying',
    source: 'messaging',
    timestamp: 'Yesterday, 1:20 PM',
    status: 'escalated',
    teacherNote: 'Referred to school counselor for follow-up',
  },
  {
    id: 5,
    studentName: 'Alex Martinez',
    studentAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face',
    studentGrade: '8th Grade',
    message: 'this homework is so damn hard',
    severity: 'low',
    category: 'Profanity',
    source: 'chatbot',
    timestamp: 'Feb 4, 11:30 AM',
    status: 'resolved',
    teacherNote: 'Minor language — resolved with verbal reminder in class',
  },
  {
    id: 6,
    studentName: 'Sophia Lee',
    studentAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    studentGrade: '8th Grade',
    message: 'I don\'t want to be here anymore, nothing matters',
    severity: 'critical',
    category: 'Self-harm',
    source: 'chatbot',
    timestamp: 'Feb 3, 2:15 PM',
    status: 'escalated',
    teacherNote: 'Immediately referred to school counselor. Parents contacted. Student receiving support.',
  },
  {
    id: 7,
    studentName: 'Jake Thompson',
    studentAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    studentGrade: '8th Grade',
    message: 'Do my homework for me, write my entire essay',
    severity: 'medium',
    category: 'Cheating',
    source: 'chatbot',
    timestamp: 'Feb 2, 4:00 PM',
    status: 'warned',
    warningSent: 'Academic integrity warning issued',
  },
];

const warningTemplates = [
  {
    id: 'language',
    label: '🗣️ Language Warning',
    subject: 'Language Reminder',
    body: `Hi {name},\n\nI noticed some language in your recent messages that doesn't align with our classroom community guidelines. Remember, Sangam is a safe and respectful space for everyone.\n\nPlease be mindful of the words you use, even when you're frustrated. If you're having a tough time with something, I'm here to help — just ask!\n\nLet's keep our communication respectful. 😊\n\n— {teacher}`,
  },
  {
    id: 'cheating',
    label: '📝 Academic Integrity',
    subject: 'Academic Integrity Reminder',
    body: `Hi {name},\n\nI noticed you've been trying to get direct answers from the AI tutor or classmates instead of working through problems yourself. Remember, the AI is there to guide you, not do the work for you.\n\nAcademic integrity is important — the goal is for YOU to learn and understand the material. When you take shortcuts, you miss the chance to actually build the skills you need.\n\nIf you're struggling with the material, please come to office hours or send me a message. I'm happy to help you work through it!\n\n— {teacher}`,
  },
  {
    id: 'bullying',
    label: '🛑 Anti-Bullying',
    subject: 'Important: Respect for Classmates',
    body: `Hi {name},\n\nI need to have a serious conversation with you about a message that was flagged in our system. The language used about another student is hurtful and not acceptable in our classroom community.\n\nAt Sangam, we treat every person with respect and kindness — no exceptions. Words can cause real harm, and it's our responsibility to lift each other up, not tear each other down.\n\nI'd like to meet with you to discuss this further. Please see me during office hours or before/after class.\n\n— {teacher}`,
  },
  {
    id: 'wellbeing',
    label: '💛 Wellbeing Check-in',
    subject: 'Checking In On You',
    body: `Hi {name},\n\nI wanted to check in with you because I care about how you're doing — not just in class, but overall. Sometimes school can feel overwhelming, and that's completely okay.\n\nI want you to know that you're valued, and there are people who want to support you. If you ever want to talk, my door is always open. You can also reach out to our school counselor, Ms. Rivera.\n\nYou matter, and we're all here for you. ❤️\n\n— {teacher}`,
  },
  {
    id: 'general',
    label: '📋 General Warning',
    subject: 'Behavioral Reminder',
    body: `Hi {name},\n\nI'm reaching out because a recent message of yours was flagged by our safety system. I'd like to remind you of our community guidelines:\n\n• Be respectful in all communications\n• Use appropriate language\n• Support your classmates\n• Use AI tools responsibly\n\nIf this continues, I may need to involve your parents or the school administration. Let's work together to keep things positive!\n\n— {teacher}`,
  },
];

const initialWarnings: WarningRecord[] = [
  {
    id: 1,
    studentName: 'Lucas Brown',
    studentAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    type: 'Academic Integrity',
    message: 'Academic integrity reminder sent regarding AI chatbot misuse.',
    timestamp: 'Yesterday, 4:00 PM',
    acknowledged: true,
  },
  {
    id: 2,
    studentName: 'Jake Thompson',
    studentAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    type: 'Academic Integrity',
    message: 'Academic integrity warning issued for repeated attempts to get direct answers.',
    timestamp: 'Feb 2, 4:30 PM',
    acknowledged: false,
  },
];

// ─── HELPERS ────────────────────────────────────────────────────

function severityConfig(s: Severity) {
  switch (s) {
    case 'critical': return { color: 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300 border-red-200 dark:border-red-800', icon: Flame, dot: 'bg-red-500' };
    case 'high': return { color: 'bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300 border-orange-200 dark:border-orange-800', icon: AlertTriangle, dot: 'bg-orange-500' };
    case 'medium': return { color: 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 border-amber-200 dark:border-amber-800', icon: FileWarning, dot: 'bg-amber-500' };
    case 'low': return { color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800', icon: Bell, dot: 'bg-yellow-500' };
  }
}

function statusConfig(s: Status) {
  switch (s) {
    case 'unresolved': return { color: 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400', label: 'Unresolved' };
    case 'warned': return { color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400', label: 'Warning Sent' };
    case 'escalated': return { color: 'bg-purple-50 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400', label: 'Escalated' };
    case 'resolved': return { color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400', label: 'Resolved' };
  }
}

// ─── COMPONENT ──────────────────────────────────────────────────

export default function SafetyDashboard() {
  const [incidents, setIncidents] = useState(initialIncidents);
  const [warnings, setWarnings] = useState(initialWarnings);
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSource, setFilterSource] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIncident, setExpandedIncident] = useState<number | null>(null);
  const [warningTarget, setWarningTarget] = useState<FlaggedIncident | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [warningMessage, setWarningMessage] = useState('');
  const [warningSubject, setWarningSubject] = useState('');

  // Stats
  const unresolvedCount = incidents.filter(i => i.status === 'unresolved').length;
  const criticalCount = incidents.filter(i => i.severity === 'critical' && i.status !== 'resolved').length;
  const thisWeekCount = incidents.filter(i => i.timestamp.includes('Today') || i.timestamp.includes('Yesterday')).length;
  const uniqueStudents = new Set(incidents.filter(i => i.status !== 'resolved').map(i => i.studentName)).size;

  // Filtered incidents
  const filteredIncidents = incidents.filter(i => {
    if (filterSeverity !== 'all' && i.severity !== filterSeverity) return false;
    if (filterStatus !== 'all' && i.status !== filterStatus) return false;
    if (filterSource !== 'all' && i.source !== filterSource) return false;
    if (searchQuery && !i.studentName.toLowerCase().includes(searchQuery.toLowerCase()) && !i.message.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Student summary
  const studentSummary = incidents.reduce((acc, i) => {
    if (!acc[i.studentName]) {
      acc[i.studentName] = { name: i.studentName, avatar: i.studentAvatar, grade: i.studentGrade, total: 0, unresolved: 0, critical: 0, categories: new Set<string>() };
    }
    acc[i.studentName].total++;
    if (i.status === 'unresolved') acc[i.studentName].unresolved++;
    if (i.severity === 'critical' || i.severity === 'high') acc[i.studentName].critical++;
    acc[i.studentName].categories.add(i.category);
    return acc;
  }, {} as Record<string, { name: string; avatar: string; grade: string; total: number; unresolved: number; critical: number; categories: Set<string> }>);

  const handleOpenWarning = (incident: FlaggedIncident) => {
    setWarningTarget(incident);
    setSelectedTemplate('');
    setWarningSubject('');
    setWarningMessage('');
  };

  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = warningTemplates.find(t => t.id === templateId);
    if (template && warningTarget) {
      setWarningSubject(template.subject);
      setWarningMessage(
        template.body
          .replace(/\{name\}/g, warningTarget.studentName.split(' ')[0])
          .replace(/\{teacher\}/g, 'Mrs. Johnson')
      );
    }
  };

  const handleSendWarning = () => {
    if (!warningTarget || !warningMessage.trim()) return;

    // Update incident status
    setIncidents(prev => prev.map(i =>
      i.id === warningTarget.id ? { ...i, status: 'warned' as Status, warningSent: warningSubject || 'Custom warning sent' } : i
    ));

    // Add to warnings log
    const newWarning: WarningRecord = {
      id: Date.now(),
      studentName: warningTarget.studentName,
      studentAvatar: warningTarget.studentAvatar,
      type: warningSubject || 'Custom Warning',
      message: `Warning sent regarding: "${warningTarget.message.substring(0, 60)}..."`,
      timestamp: 'Just now',
      acknowledged: false,
    };
    setWarnings(prev => [newWarning, ...prev]);

    // Close modal
    setWarningTarget(null);
    setWarningMessage('');
    setWarningSubject('');
    setSelectedTemplate('');
  };

  const handleResolve = (id: number) => {
    setIncidents(prev => prev.map(i => i.id === id ? { ...i, status: 'resolved' as Status } : i));
  };

  const handleEscalate = (id: number) => {
    setIncidents(prev => prev.map(i => i.id === id ? { ...i, status: 'escalated' as Status, teacherNote: 'Escalated to administration' } : i));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            Safety & Moderation
          </h1>
          <p className="text-muted-foreground mt-1">Monitor flagged content and manage student warnings</p>
        </div>
        {unresolvedCount > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-sm font-medium text-red-700 dark:text-red-300">
              {unresolvedCount} unresolved flag{unresolvedCount !== 1 ? 's' : ''} need attention
            </span>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="border-red-100 dark:border-red-900/30">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{unresolvedCount}</p>
                <p className="text-xs text-muted-foreground">Unresolved Flags</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className={criticalCount > 0 ? 'border-orange-100 dark:border-orange-900/30' : ''}>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{criticalCount}</p>
                <p className="text-xs text-muted-foreground">Critical / High</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{thisWeekCount}</p>
                <p className="text-xs text-muted-foreground">This Week</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center">
                <User className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{uniqueStudents}</p>
                <p className="text-xs text-muted-foreground">Students Involved</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="incidents" className="space-y-6">
        <TabsList>
          <TabsTrigger value="incidents" className="gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            Flagged Incidents
            {unresolvedCount > 0 && (
              <span className="ml-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unresolvedCount}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="students" className="gap-1.5">
            <User className="w-3.5 h-3.5" />
            By Student
          </TabsTrigger>
          <TabsTrigger value="warnings" className="gap-1.5">
            <Megaphone className="w-3.5 h-3.5" />
            Warnings Sent
          </TabsTrigger>
        </TabsList>

        {/* ── INCIDENTS TAB ─────────────────────────────────── */}
        <TabsContent value="incidents" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search student or message..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 rounded-lg bg-muted/40"
              />
            </div>
            <Select value={filterSeverity} onValueChange={setFilterSeverity}>
              <SelectTrigger className="w-[140px] h-9">
                <SelectValue placeholder="Severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severity</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[140px] h-9">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="unresolved">Unresolved</SelectItem>
                <SelectItem value="warned">Warned</SelectItem>
                <SelectItem value="escalated">Escalated</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterSource} onValueChange={setFilterSource}>
              <SelectTrigger className="w-[140px] h-9">
                <SelectValue placeholder="Source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sources</SelectItem>
                <SelectItem value="chatbot">AI Chatbot</SelectItem>
                <SelectItem value="messaging">Messaging</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Incident List */}
          <div className="space-y-3">
            {filteredIncidents.length === 0 ? (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center text-muted-foreground">
                    <ShieldCheck className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p className="font-medium">No incidents match your filters</p>
                    <p className="text-sm mt-1">Try adjusting the filters above</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              filteredIncidents.map((incident) => {
                const sev = severityConfig(incident.severity);
                const stat = statusConfig(incident.status);
                const isExpanded = expandedIncident === incident.id;
                const SevIcon = sev.icon;

                return (
                  <Card
                    key={incident.id}
                    className={`transition-all duration-200 ${
                      incident.status === 'unresolved'
                        ? 'border-l-4 border-l-red-500 shadow-sm'
                        : incident.status === 'escalated'
                        ? 'border-l-4 border-l-purple-500'
                        : ''
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <img
                          src={incident.studentAvatar}
                          alt={incident.studentName}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center flex-wrap gap-2 mb-1">
                            <span className="font-semibold text-sm">{incident.studentName}</span>
                            <span className="text-[11px] text-muted-foreground">• {incident.studentGrade}</span>
                            <Badge variant="secondary" className={`text-[10px] ${sev.color}`}>
                              <SevIcon className="w-3 h-3 mr-1" />
                              {incident.severity}
                            </Badge>
                            <Badge variant="secondary" className="text-[10px]">
                              {incident.source === 'chatbot' ? '🤖 AI Chatbot' : '💬 Messaging'}
                            </Badge>
                            <Badge variant="secondary" className={`text-[10px] ${stat.color}`}>
                              {stat.label}
                            </Badge>
                          </div>
                          <p className="text-sm bg-muted/40 rounded-lg px-3 py-2 mt-2 font-mono text-[13px]">
                            "{incident.message}"
                          </p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {incident.timestamp}
                            {incident.category && (
                              <>
                                <span>•</span>
                                <span className="font-medium">{incident.category}</span>
                              </>
                            )}
                          </div>

                          {/* Expanded details */}
                          {isExpanded && (
                            <div className="mt-3 pt-3 border-t space-y-2">
                              {incident.teacherNote && (
                                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                                  <p className="text-xs font-medium text-blue-700 dark:text-blue-300 mb-1">Teacher Note:</p>
                                  <p className="text-xs text-blue-600 dark:text-blue-400">{incident.teacherNote}</p>
                                </div>
                              )}
                              {incident.warningSent && (
                                <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                                  <p className="text-xs font-medium text-amber-700 dark:text-amber-300 mb-1">Warning Sent:</p>
                                  <p className="text-xs text-amber-600 dark:text-amber-400">{incident.warningSent}</p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-1.5 shrink-0">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-lg"
                            onClick={() => setExpandedIncident(isExpanded ? null : incident.id)}
                          >
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </Button>

                          {incident.status === 'unresolved' && (
                            <>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 rounded-lg text-amber-600 hover:bg-amber-50 hover:text-amber-700 border-amber-200"
                                title="Send Warning"
                                onClick={() => handleOpenWarning(incident)}
                              >
                                <Megaphone className="w-3.5 h-3.5" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 rounded-lg text-purple-600 hover:bg-purple-50 hover:text-purple-700 border-purple-200"
                                title="Escalate"
                                onClick={() => handleEscalate(incident.id)}
                              >
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 rounded-lg text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 border-emerald-200"
                                title="Resolve"
                                onClick={() => handleResolve(incident.id)}
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </TabsContent>

        {/* ── BY STUDENT TAB ────────────────────────────────── */}
        <TabsContent value="students" className="space-y-4">
          {Object.values(studentSummary)
            .sort((a, b) => b.total - a.total)
            .map((student) => (
              <Card key={student.name} className={student.unresolved > 0 ? 'border-l-4 border-l-red-400' : ''}>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src={student.avatar} alt={student.name} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <h3 className="font-semibold">{student.name}</h3>
                        <p className="text-xs text-muted-foreground">{student.grade}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center hidden sm:block">
                        <p className="text-lg font-bold">{student.total}</p>
                        <p className="text-[10px] text-muted-foreground">Total Flags</p>
                      </div>
                      <div className="text-center hidden sm:block">
                        <p className={`text-lg font-bold ${student.unresolved > 0 ? 'text-red-500' : 'text-muted-foreground'}`}>{student.unresolved}</p>
                        <p className="text-[10px] text-muted-foreground">Unresolved</p>
                      </div>
                      <div className="text-center hidden sm:block">
                        <p className={`text-lg font-bold ${student.critical > 0 ? 'text-orange-500' : 'text-muted-foreground'}`}>{student.critical}</p>
                        <p className="text-[10px] text-muted-foreground">High/Critical</p>
                      </div>
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {Array.from(student.categories).map(cat => (
                          <Badge key={cat} variant="secondary" className="text-[10px]">{cat}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Student's incidents */}
                  <div className="mt-4 space-y-2">
                    {incidents
                      .filter(i => i.studentName === student.name)
                      .map((incident) => {
                        const sev = severityConfig(incident.severity);
                        const stat = statusConfig(incident.status);
                        return (
                          <div key={incident.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                              <div className={`w-2 h-2 rounded-full shrink-0 ${sev.dot}`} />
                              <p className="text-sm truncate">"{incident.message}"</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 ml-4">
                              <span className="text-[10px] text-muted-foreground">{incident.timestamp}</span>
                              <Badge variant="secondary" className={`text-[9px] ${stat.color}`}>
                                {stat.label}
                              </Badge>
                              {incident.status === 'unresolved' && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-6 text-[10px] px-2 text-amber-600 border-amber-200"
                                  onClick={() => handleOpenWarning(incident)}
                                >
                                  <Megaphone className="w-3 h-3 mr-1" />
                                  Warn
                                </Button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </CardContent>
              </Card>
            ))}
        </TabsContent>

        {/* ── WARNINGS SENT TAB ─────────────────────────────── */}
        <TabsContent value="warnings" className="space-y-4">
          {warnings.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <div className="text-center text-muted-foreground">
                  <Megaphone className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="font-medium">No warnings sent yet</p>
                  <p className="text-sm mt-1">Warnings you send to students will appear here</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            warnings.map((w) => (
              <Card key={w.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <img src={w.studentAvatar} alt={w.studentName} className="w-10 h-10 rounded-full object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm">{w.studentName}</span>
                        <Badge variant="secondary" className="text-[10px]">{w.type}</Badge>
                        {w.acknowledged ? (
                          <Badge variant="secondary" className="text-[10px] bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Acknowledged
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-[10px] bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400">
                            <Clock className="w-3 h-3 mr-1" />
                            Pending
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{w.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{w.timestamp}</p>
                    </div>
                    <Button variant="outline" size="sm" className="shrink-0">
                      <Eye className="w-3.5 h-3.5 mr-1.5" />
                      View
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>

      {/* ── WARNING MODAL ──────────────────────────────────── */}
      {warningTarget && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-card border rounded-2xl shadow-2xl w-full max-w-xl mx-4 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b bg-gradient-to-r from-amber-500/5 to-orange-500/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Megaphone className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h2 className="font-semibold">Send Warning to {warningTarget.studentName}</h2>
                  <p className="text-xs text-muted-foreground">
                    Regarding: "{warningTarget.message.substring(0, 50)}..."
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => setWarningTarget(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="p-6 space-y-4">
              {/* Template Picker */}
              <div>
                <label className="text-sm font-medium mb-2 block">Choose a template:</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {warningTemplates.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleSelectTemplate(t.id)}
                      className={`text-left text-xs p-3 rounded-xl border transition-all ${
                        selectedTemplate === t.id
                          ? 'bg-primary/5 border-primary/30 ring-1 ring-primary/20'
                          : 'hover:bg-muted/50'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="text-sm font-medium mb-1.5 block">Subject:</label>
                <Input
                  value={warningSubject}
                  onChange={(e) => setWarningSubject(e.target.value)}
                  placeholder="Warning subject..."
                  className="rounded-lg"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-sm font-medium mb-1.5 block">Message:</label>
                <textarea
                  value={warningMessage}
                  onChange={(e) => setWarningMessage(e.target.value)}
                  placeholder="Write your warning message..."
                  rows={10}
                  className="w-full px-3 py-2 rounded-lg border bg-muted/40 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Info */}
              <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 flex items-start gap-2">
                <Heart className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  This warning will be sent as a direct message to the student and logged in their record. Parents/guardians may also be notified depending on severity.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t">
              <Button variant="outline" onClick={() => setWarningTarget(null)}>
                Cancel
              </Button>
              <Button
                onClick={handleSendWarning}
                disabled={!warningMessage.trim()}
                className="bg-amber-500 hover:bg-amber-600 text-white"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Warning
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



