import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Search,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Phone,
  Video,
  Pin,
  Star,
  Check,
  CheckCheck,
  Image as ImageIcon,
  File,
  ArrowLeft,
  Plus,
  Users,
  Hash,
  Circle,
  MessageSquare,
  ShieldAlert,
  X,
  AlertTriangle,
  Eye,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { moderateContent, type FlagSeverity, type FlagCategory } from '@/utils/contentModeration';

interface Message {
  id: number;
  senderId: number;
  text: string;
  timestamp: string;
  read: boolean;
  type: 'text' | 'image' | 'file';
  fileName?: string;
  reactions?: string[];
  flagged?: boolean;
  flagSeverity?: FlagSeverity;
  flagCategory?: FlagCategory;
}

interface FlaggedAlert {
  id: number;
  studentName: string;
  message: string;
  severity: FlagSeverity;
  category: FlagCategory;
  teacherAlert: string;
  timestamp: string;
  reviewed: boolean;
}

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
  online: boolean;
  typing: boolean;
  pinned: boolean;
  isGroup: boolean;
  members?: number;
  role?: string;
  messages: Message[];
}

const teacherConversations: Conversation[] = [
  {
    id: 1, name: 'Alex Martinez', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Can you explain the fractions homework?', lastMessageTime: '2 min ago', unread: 2, online: true, typing: false, pinned: true, isGroup: false, role: 'Student • 8th Grade',
    messages: [
      { id: 1, senderId: 101, text: 'Hi Mrs. Johnson! I have a question about the homework.', timestamp: '10:30 AM', read: true, type: 'text' },
      { id: 2, senderId: 1, text: 'Of course! What\'s giving you trouble?', timestamp: '10:32 AM', read: true, type: 'text' },
      { id: 3, senderId: 101, text: 'I\'m stuck on problem #5. How do you find the common denominator when one number is prime?', timestamp: '10:35 AM', read: true, type: 'text' },
      { id: 4, senderId: 1, text: 'Great question! When one denominator is prime, the LCD is simply the product of the two denominators. For example, with 3 and 8, the LCD would be 24.', timestamp: '10:38 AM', read: true, type: 'text' },
      { id: 5, senderId: 101, text: 'Oh that makes sense! So for 1/3 + 2/8, I would convert to 8/24 + 6/24?', timestamp: '10:40 AM', read: true, type: 'text' },
      { id: 6, senderId: 1, text: 'Exactly right! 👏 You\'ve got it. Now try #6 which uses the same concept.', timestamp: '10:42 AM', read: true, type: 'text' },
      { id: 7, senderId: 101, text: 'Thank you so much! Also, can you explain the fractions homework from today?', timestamp: '11:05 AM', read: false, type: 'text' },
      { id: 8, senderId: 101, text: 'Can you explain the fractions homework?', timestamp: '11:06 AM', read: false, type: 'text' },
    ]
  },
  {
    id: 2, name: 'Emma Chen', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'I submitted my extra credit project!', lastMessageTime: '15 min ago', unread: 1, online: true, typing: true, pinned: false, isGroup: false, role: 'Student • 8th Grade',
    messages: [
      { id: 1, senderId: 102, text: 'Hi! I wanted to let you know I finished the extra credit project early.', timestamp: '9:45 AM', read: true, type: 'text' },
      { id: 2, senderId: 1, text: 'That\'s wonderful, Emma! I\'ll review it tonight. What topic did you choose?', timestamp: '9:50 AM', read: true, type: 'text' },
      { id: 3, senderId: 102, text: 'I did a visual guide on fraction operations using cooking recipes! 🍕', timestamp: '9:52 AM', read: true, type: 'text' },
      { id: 4, senderId: 102, text: 'I submitted my extra credit project!', timestamp: '10:00 AM', read: false, type: 'text' },
    ]
  },
  {
    id: 3, name: 'Period 3 - Algebra', avatar: '', lastMessage: 'Reminder: Quiz tomorrow!', lastMessageTime: '1 hr ago', unread: 0, online: false, typing: false, pinned: true, isGroup: true, members: 28,
    messages: [
      { id: 1, senderId: 1, text: '📢 Good morning everyone! Just a reminder that we have our fractions quiz tomorrow.', timestamp: '8:00 AM', read: true, type: 'text' },
      { id: 2, senderId: 1, text: 'Please review chapters 4-5 and the practice problems from Monday.', timestamp: '8:01 AM', read: true, type: 'text' },
      { id: 3, senderId: 103, text: 'Will the quiz cover mixed numbers too?', timestamp: '8:15 AM', read: true, type: 'text' },
      { id: 4, senderId: 1, text: 'Yes, mixed numbers will be included. Focus on converting between improper fractions and mixed numbers.', timestamp: '8:20 AM', read: true, type: 'text' },
      { id: 5, senderId: 104, text: 'Can we use calculators?', timestamp: '8:25 AM', read: true, type: 'text' },
      { id: 6, senderId: 1, text: 'No calculators for this one — it\'s about understanding the concepts. You\'ve got this! 💪', timestamp: '8:30 AM', read: true, type: 'text' },
      { id: 7, senderId: 1, text: 'Reminder: Quiz tomorrow!', timestamp: '9:00 AM', read: true, type: 'text' },
    ]
  },
  {
    id: 4, name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Your lesson plan looks great!', lastMessageTime: '3 hrs ago', unread: 0, online: false, typing: false, pinned: false, isGroup: false, role: 'Teacher • Science',
    messages: [
      { id: 1, senderId: 1, text: 'Hey Michael! Did you get a chance to look at the cross-curricular lesson I shared?', timestamp: 'Yesterday 3:00 PM', read: true, type: 'text' },
      { id: 2, senderId: 2, text: 'Yes! I love how you connected fractions to measuring ingredients in science experiments. Your lesson plan looks great!', timestamp: 'Yesterday 4:15 PM', read: true, type: 'text' },
    ]
  },
  {
    id: 5, name: 'Sophia Lee', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Thank you for the feedback on my essay!', lastMessageTime: 'Yesterday', unread: 0, online: false, typing: false, pinned: false, isGroup: false, role: 'Student • 8th Grade',
    messages: [
      { id: 1, senderId: 104, text: 'Thank you for the detailed feedback on my essay! I\'ll revise the conclusion.', timestamp: 'Yesterday 2:30 PM', read: true, type: 'text' },
      { id: 2, senderId: 1, text: 'You\'re welcome, Sophia! Your analysis was really strong. Just make sure to tie back to your thesis in the conclusion.', timestamp: 'Yesterday 2:45 PM', read: true, type: 'text' },
      { id: 3, senderId: 104, text: 'Thank you for the feedback on my essay!', timestamp: 'Yesterday 3:00 PM', read: true, type: 'text' },
    ]
  },
  {
    id: 6, name: 'Lucas Brown', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'I\'ll try to get it done by Friday', lastMessageTime: 'Yesterday', unread: 0, online: true, typing: false, pinned: false, isGroup: false, role: 'Student • 8th Grade',
    messages: [
      { id: 1, senderId: 1, text: 'Hi Lucas, I noticed you haven\'t submitted the linear equations worksheet yet. Is everything okay?', timestamp: 'Yesterday 11:00 AM', read: true, type: 'text' },
      { id: 2, senderId: 105, text: 'Sorry Mrs. Johnson, I\'ve been having trouble with two-step equations. Can I come to office hours?', timestamp: 'Yesterday 1:00 PM', read: true, type: 'text' },
      { id: 3, senderId: 1, text: 'Of course! My office hours are Tuesday and Thursday 3-4 PM. I\'d also recommend checking out the equation balance game in the lesson.', timestamp: 'Yesterday 1:15 PM', read: true, type: 'text' },
      { id: 4, senderId: 105, text: 'I\'ll try to get it done by Friday', timestamp: 'Yesterday 1:30 PM', read: true, type: 'text' },
    ]
  },
];

const studentConversations: Conversation[] = [
  {
    id: 1, name: 'Mrs. Johnson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Great job on the quiz! Keep it up!', lastMessageTime: '30 min ago', unread: 1, online: true, typing: false, pinned: true, isGroup: false, role: 'Teacher • Algebra',
    messages: [
      { id: 1, senderId: 101, text: 'Hi Mrs. Johnson! I just finished the practice quiz and got a 92%!', timestamp: '10:00 AM', read: true, type: 'text' },
      { id: 2, senderId: 1, text: 'That\'s amazing, Alex! Your hard work is really paying off.', timestamp: '10:05 AM', read: true, type: 'text' },
      { id: 3, senderId: 1, text: 'I noticed you improved a lot on the fraction comparison questions. What helped you the most?', timestamp: '10:06 AM', read: true, type: 'text' },
      { id: 4, senderId: 101, text: 'The pizza fraction builder activity really helped me visualize it! 🍕', timestamp: '10:10 AM', read: true, type: 'text' },
      { id: 5, senderId: 1, text: 'Great job on the quiz! Keep it up!', timestamp: '10:15 AM', read: false, type: 'text' },
    ]
  },
  {
    id: 2, name: 'Period 3 - Algebra', avatar: '', lastMessage: 'Reminder: Quiz tomorrow!', lastMessageTime: '1 hr ago', unread: 3, online: false, typing: false, pinned: true, isGroup: true, members: 28,
    messages: [
      { id: 1, senderId: 1, text: '📢 Good morning everyone! Just a reminder that we have our fractions quiz tomorrow.', timestamp: '8:00 AM', read: true, type: 'text' },
      { id: 2, senderId: 1, text: 'Please review chapters 4-5 and the practice problems from Monday.', timestamp: '8:01 AM', read: true, type: 'text' },
      { id: 3, senderId: 103, text: 'Will the quiz cover mixed numbers too?', timestamp: '8:15 AM', read: true, type: 'text' },
      { id: 4, senderId: 1, text: 'Yes, mixed numbers will be included. Focus on converting between improper fractions and mixed numbers.', timestamp: '8:20 AM', read: true, type: 'text' },
      { id: 5, senderId: 1, text: 'Reminder: Quiz tomorrow!', timestamp: '9:00 AM', read: false, type: 'text' },
    ]
  },
  {
    id: 3, name: 'Emma Chen', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Want to study together for the quiz?', lastMessageTime: '2 hrs ago', unread: 0, online: true, typing: false, pinned: false, isGroup: false, role: 'Classmate • 8th Grade',
    messages: [
      { id: 1, senderId: 102, text: 'Hey Alex! Want to study together for the quiz tomorrow?', timestamp: 'Yesterday 4:00 PM', read: true, type: 'text' },
      { id: 2, senderId: 101, text: 'Yeah sure! Library after school?', timestamp: 'Yesterday 4:05 PM', read: true, type: 'text' },
      { id: 3, senderId: 102, text: 'Perfect! I\'ll bring my notes from the fraction lesson', timestamp: 'Yesterday 4:08 PM', read: true, type: 'text' },
      { id: 4, senderId: 102, text: 'Want to study together for the quiz?', timestamp: '8:30 AM', read: true, type: 'text' },
    ]
  },
  {
    id: 4, name: 'Study Group - Math', avatar: '', lastMessage: 'James: I found a great video on YouTube', lastMessageTime: 'Yesterday', unread: 0, online: false, typing: false, pinned: false, isGroup: true, members: 5,
    messages: [
      { id: 1, senderId: 103, text: 'Hey guys, anyone else confused about problem 12?', timestamp: 'Yesterday 5:00 PM', read: true, type: 'text' },
      { id: 2, senderId: 101, text: 'Yeah that one was tricky. You need to find the LCD first.', timestamp: 'Yesterday 5:05 PM', read: true, type: 'text' },
      { id: 3, senderId: 102, text: 'I can help explain it! The trick is to factor the denominators.', timestamp: 'Yesterday 5:10 PM', read: true, type: 'text' },
      { id: 4, senderId: 103, text: 'I found a great video on YouTube that explains it really well', timestamp: 'Yesterday 5:30 PM', read: true, type: 'text' },
    ]
  },
  {
    id: 5, name: 'Mr. Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    lastMessage: 'Lab report looks great!', lastMessageTime: '2 days ago', unread: 0, online: false, typing: false, pinned: false, isGroup: false, role: 'Teacher • Science',
    messages: [
      { id: 1, senderId: 101, text: 'Mr. Chen, I submitted my lab report. Could you check if the hypothesis section is formatted correctly?', timestamp: '2 days ago 2:00 PM', read: true, type: 'text' },
      { id: 2, senderId: 2, text: 'Lab report looks great! Your hypothesis was well-structured. Just add units to your data table.', timestamp: '2 days ago 3:30 PM', read: true, type: 'text' },
    ]
  },
];

export default function Messages() {
  const { user } = useAuth();
  const isTeacher = user?.role === 'teacher';
  const conversations = isTeacher ? teacherConversations : studentConversations;
  
  const [selectedConvo, setSelectedConvo] = useState<Conversation | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [moderationWarning, setModerationWarning] = useState<string | null>(null);
  const [showFlaggedPanel, setShowFlaggedPanel] = useState(false);
  const [flaggedAlerts, setFlaggedAlerts] = useState<FlaggedAlert[]>([
    {
      id: 1,
      studentName: 'Jake Thompson',
      message: 'This assignment is so stupid I hate it',
      severity: 'low',
      category: 'profanity',
      teacherAlert: 'Minor profanity detected in student message.',
      timestamp: 'Today 9:15 AM',
      reviewed: false,
    },
    {
      id: 2,
      studentName: 'Lucas Brown',
      message: 'Just give me all the answers for the test',
      severity: 'medium',
      category: 'cheating',
      teacherAlert: 'Student attempted to use messaging to get direct answers to assignments.',
      timestamp: 'Yesterday 3:45 PM',
      reviewed: true,
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUserId = isTeacher ? 1 : 101;

  useEffect(() => {
    if (selectedConvo) {
      setMessages(selectedConvo.messages);
    }
  }, [selectedConvo]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!messageInput.trim() || !selectedConvo) return;

    // ── Content moderation ──
    const modResult = moderateContent(messageInput);

    if (modResult.flagged && (modResult.severity === 'critical' || modResult.severity === 'high')) {
      setModerationWarning(modResult.message);
      setMessageInput('');
      // Add to teacher's flagged alerts queue
      const alert: FlaggedAlert = {
        id: Date.now(),
        studentName: user?.name || 'Unknown',
        message: messageInput,
        severity: modResult.severity,
        category: modResult.category,
        teacherAlert: modResult.teacherAlert || '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        reviewed: false,
      };
      setFlaggedAlerts(prev => [alert, ...prev]);
      setTimeout(() => setModerationWarning(null), 6000);
      return;
    }

    const newMsg: Message = {
      id: Date.now(),
      senderId: currentUserId,
      text: messageInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type: 'text',
      flagged: modResult.flagged,
      flagSeverity: modResult.severity,
      flagCategory: modResult.category,
    };

    if (modResult.flagged && modResult.teacherAlert) {
      const alert: FlaggedAlert = {
        id: Date.now(),
        studentName: user?.name || 'Unknown',
        message: messageInput,
        severity: modResult.severity,
        category: modResult.category,
        teacherAlert: modResult.teacherAlert,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        reviewed: false,
      };
      setFlaggedAlerts(prev => [alert, ...prev]);
    }

    setMessages(prev => [...prev, newMsg]);
    setMessageInput('');
    setModerationWarning(null);

    // Simulate reply
    setTimeout(() => {
      const replies = [
        'Got it, thanks!',
        'That makes sense. Let me think about it.',
        'Sure! I\'ll work on that right away.',
        'Thank you for the help! 😊',
        'I appreciate your quick response!',
        'Perfect, that\'s exactly what I needed to know.',
      ];
      const reply: Message = {
        id: Date.now() + 1,
        senderId: selectedConvo.messages[0]?.senderId === currentUserId
          ? (selectedConvo.messages.find(m => m.senderId !== currentUserId)?.senderId || 999)
          : selectedConvo.messages[0]?.senderId || 999,
        text: replies[Math.floor(Math.random() * replies.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
        type: 'text',
      };
      setMessages(prev => [...prev, reply]);
    }, 1500 + Math.random() * 2000);
  };

  const filteredConversations = conversations.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectConversation = (convo: Conversation) => {
    setSelectedConvo(convo);
    setShowMobileChat(true);
  };

  return (
    <div className="h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] flex overflow-hidden">
      {/* Conversation List */}
      <div className={`w-full lg:w-96 border-r bg-card flex flex-col shrink-0 ${showMobileChat ? 'hidden lg:flex' : 'flex'}`}>
        {/* Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              Messages
            </h1>
            <div className="flex items-center gap-1">
              {isTeacher && (
                <Button
                  size="icon"
                  variant={showFlaggedPanel ? 'default' : 'ghost'}
                  className={`rounded-lg h-9 w-9 relative ${showFlaggedPanel ? 'bg-red-500 hover:bg-red-600 text-white' : ''}`}
                  onClick={() => setShowFlaggedPanel(!showFlaggedPanel)}
                  title="Flagged Messages"
                >
                  <ShieldAlert className="w-4 h-4" />
                  {flaggedAlerts.filter(a => !a.reviewed).length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-card">
                      {flaggedAlerts.filter(a => !a.reviewed).length}
                    </span>
                  )}
                </Button>
              )}
              <Button size="icon" variant="ghost" className="rounded-lg h-9 w-9">
                <Plus className="w-5 h-5" />
              </Button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 bg-muted/40 border-border/50 rounded-lg"
            />
          </div>
        </div>

        {/* Pinned */}
        {filteredConversations.some(c => c.pinned) && (
          <div className="px-4 pt-3 pb-1">
            <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <Pin className="w-3 h-3" />
              Pinned
            </p>
          </div>
        )}

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations
            .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))
            .map((convo) => (
              <button
                key={convo.id}
                onClick={() => selectConversation(convo)}
                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left ${
                  selectedConvo?.id === convo.id ? 'bg-primary/5 border-r-2 border-primary' : ''
                } ${convo.pinned && !filteredConversations.filter(c => !c.pinned).find(c => c.id === convo.id) ? '' : ''}`}
              >
                <div className="relative shrink-0">
                  {convo.isGroup ? (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                  ) : (
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={convo.avatar} />
                      <AvatarFallback>{convo.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                  {convo.online && !convo.isGroup && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-success rounded-full ring-2 ring-card" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm truncate">{convo.name}</span>
                    <span className="text-[11px] text-muted-foreground shrink-0">{convo.lastMessageTime}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <p className="text-sm text-muted-foreground truncate">
                      {convo.typing ? (
                        <span className="text-primary italic">typing...</span>
                      ) : (
                        convo.lastMessage
                      )}
                    </p>
                    {convo.unread > 0 && (
                      <span className="shrink-0 w-5 h-5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                        {convo.unread}
                      </span>
                    )}
                  </div>
                  {convo.isGroup && (
                    <p className="text-[11px] text-muted-foreground mt-0.5">{convo.members} members</p>
                  )}
                </div>
              </button>
            ))}
        </div>
      </div>

      {/* Flagged Alerts Panel (Teacher only) */}
      {isTeacher && showFlaggedPanel && (
        <div className="w-80 border-r bg-card flex flex-col shrink-0 hidden lg:flex">
          <div className="p-4 border-b bg-red-50 dark:bg-red-950/20">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm flex items-center gap-2 text-red-700 dark:text-red-300">
                <ShieldAlert className="w-4 h-4" />
                Flagged Messages
              </h2>
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 rounded-lg"
                onClick={() => setShowFlaggedPanel(false)}
              >
                <X className="w-3.5 h-3.5" />
              </Button>
            </div>
            <p className="text-[11px] text-red-600/70 dark:text-red-400/70 mt-1">
              {flaggedAlerts.filter(a => !a.reviewed).length} unreviewed alerts
            </p>
          </div>
          <div className="flex-1 overflow-y-auto">
            {flaggedAlerts.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground text-sm">
                <ShieldAlert className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p>No flagged messages</p>
              </div>
            ) : (
              <div className="divide-y">
                {flaggedAlerts.map((alert) => (
                  <div key={alert.id} className={`p-3 ${alert.reviewed ? 'opacity-60' : ''}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-xs">{alert.studentName}</span>
                          <Badge
                            variant="secondary"
                            className={`text-[9px] px-1.5 py-0 ${
                              alert.severity === 'critical'
                                ? 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                                : alert.severity === 'high'
                                ? 'bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300'
                                : alert.severity === 'medium'
                                ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                                : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-300'
                            }`}
                          >
                            {alert.severity}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">"{alert.message}"</p>
                        <p className="text-[10px] text-destructive mt-1">{alert.teacherAlert}</p>
                        <p className="text-[10px] text-muted-foreground mt-1">{alert.timestamp}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      {!alert.reviewed ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-6 text-[10px] px-2"
                          onClick={() => setFlaggedAlerts(prev => prev.map(a => a.id === alert.id ? { ...a, reviewed: true } : a))}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Mark Reviewed
                        </Button>
                      ) : (
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Check className="w-3 h-3" /> Reviewed
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Chat Area */}
      <div className={`flex-1 flex flex-col bg-background ${!showMobileChat ? 'hidden lg:flex' : 'flex'}`}>
        {selectedConvo ? (
          <>
            {/* Chat Header */}
            <div className="h-16 border-b bg-card flex items-center justify-between px-4 lg:px-6 shrink-0">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden h-9 w-9"
                  onClick={() => setShowMobileChat(false)}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>

                <div className="relative">
                  {selectedConvo.isGroup ? (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center">
                      <Users className="w-4 h-4 text-primary" />
                    </div>
                  ) : (
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={selectedConvo.avatar} />
                      <AvatarFallback>{selectedConvo.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                  {selectedConvo.online && !selectedConvo.isGroup && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success rounded-full ring-2 ring-card" />
                  )}
                </div>

                <div>
                  <h2 className="font-semibold text-sm">{selectedConvo.name}</h2>
                  <p className="text-xs text-muted-foreground">
                    {selectedConvo.isGroup
                      ? `${selectedConvo.members} members`
                      : selectedConvo.typing
                      ? 'typing...'
                      : selectedConvo.online
                      ? 'Online'
                      : 'Offline'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hidden sm:flex">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hidden sm:flex">
                  <Video className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg">
                  <Search className="w-4 h-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 rounded-xl">
                    <DropdownMenuItem><Pin className="w-4 h-4 mr-2" /> Pin Conversation</DropdownMenuItem>
                    <DropdownMenuItem><Star className="w-4 h-4 mr-2" /> Star Messages</DropdownMenuItem>
                    <DropdownMenuItem><Users className="w-4 h-4 mr-2" /> View Profile</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 lg:px-6 py-4 space-y-4">
              {/* Date Separator */}
              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 h-px bg-border" />
                <span className="text-[11px] text-muted-foreground font-medium">Today</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              {messages.map((msg) => {
                const isMe = msg.senderId === currentUserId;
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] lg:max-w-[60%] group`}>
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed relative ${
                          isMe
                            ? msg.flagged
                              ? 'bg-red-500/90 text-white rounded-br-md ring-2 ring-red-400/30'
                              : 'bg-primary text-primary-foreground rounded-br-md'
                            : msg.flagged
                            ? 'bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/50 rounded-bl-md'
                            : 'bg-muted rounded-bl-md'
                        }`}
                      >
                        {msg.flagged && (
                          <div className={`flex items-center gap-1 text-[10px] font-medium mb-1 ${
                            isMe ? 'text-red-200' : 'text-red-500'
                          }`}>
                            <ShieldAlert className="w-3 h-3" />
                            Flagged{isTeacher ? ` — ${msg.flagCategory}` : ''}
                          </div>
                        )}
                        {msg.text}
                      </div>
                      <div className={`flex items-center gap-1.5 mt-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <span className="text-[10px] text-muted-foreground">{msg.timestamp}</span>
                        {isMe && (
                          msg.read
                            ? <CheckCheck className="w-3 h-3 text-primary" />
                            : <Check className="w-3 h-3 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {selectedConvo.typing && (
                <div className="flex justify-start">
                  <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Moderation Warning */}
            {moderationWarning && (
              <div className="mx-4 mb-0 p-3 rounded-xl border bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800/50 text-red-800 dark:text-red-200 text-xs flex items-start gap-2 shrink-0">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium">Message blocked</p>
                  <p className="mt-0.5 opacity-80">{moderationWarning}</p>
                </div>
                <button onClick={() => setModerationWarning(null)} className="shrink-0 opacity-60 hover:opacity-100">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Message Input */}
            <div className="border-t bg-card p-4 shrink-0">
              <div className="flex items-end gap-2">
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg text-muted-foreground hover:text-foreground hidden sm:flex">
                    <ImageIcon className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex-1 relative">
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                    className="pr-10 rounded-xl bg-muted/40 border-border/50"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 rounded-lg text-muted-foreground hover:text-foreground"
                  >
                    <Smile className="w-4 h-4" />
                  </Button>
                </div>

                <Button
                  size="icon"
                  className="h-9 w-9 rounded-xl shrink-0"
                  onClick={handleSend}
                  disabled={!messageInput.trim()}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center max-w-sm">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Your Messages</h2>
              <p className="text-muted-foreground text-sm">
                Select a conversation to start chatting. Send messages to {isTeacher ? 'students, parents, and colleagues' : 'teachers and classmates'}.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

