// Sangam LMS Dummy Data

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'teacher' | 'student';
  avatar: string;
  subject?: string;
  school?: string;
  rating?: number;
  lessonsCreated?: number;
  lessonsForks?: number;
  grade?: string;
  gradeLevel?: string;
  completionRate?: number;
}

export interface Course {
  id: number;
  name: string;
  code: string;
  teacher: string;
  teacherId: number;
  studentCount: number;
  color: string;
  activeAssignments: number;
  avgPerformance: number;
  period: string;
}

export interface LessonSection {
  id: number;
  type: 'video' | 'reading' | 'activity' | 'quiz';
  title: string;
  duration: string;
  videoUrl?: string;
  content?: string;
  questions?: QuizQuestion[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer: string | number;
  points: number;
}

export interface Lesson {
  id: number;
  title: string;
  subject: string;
  grade: string;
  creatorId: number;
  creator: string;
  creatorAvatar: string;
  creatorSchool: string;
  thumbnail: string;
  description: string;
  masteryRate: number;
  rating: number;
  forkCount: number;
  studentCount: number;
  viewCount: number;
  sections: LessonSection[];
  aiInsight: string;
  tags: string[];
  objectives: string[];
  materials: string[];
  timeRequired: string;
  lastUpdated: string;
  version: string;
}

export interface Assignment {
  id: number;
  title: string;
  type: 'lesson' | 'quiz' | 'assignment';
  courseId: number;
  dueDate: string;
  assignedDate: string;
  points: number;
  submittedCount: number;
  totalCount: number;
  description?: string;
}

export interface Notification {
  id: number;
  type: 'submission' | 'fork' | 'help' | 'grade' | 'announcement' | 'reminder';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface StudentProgress {
  lessonId: number;
  lessonTitle: string;
  progress: number;
  status: 'not-started' | 'in-progress' | 'completed';
  score?: number;
  completedAt?: string;
}

// Teachers
export const teachers: User[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.johnson@sangam.edu",
    role: "teacher",
    subject: "Mathematics",
    school: "Lincoln Middle School",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    rating: 4.8,
    lessonsCreated: 12,
    lessonsForks: 47
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael.chen@sangam.edu",
    role: "teacher",
    subject: "Science",
    school: "Washington High School",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 4.6,
    lessonsCreated: 8,
    lessonsForks: 28
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    email: "emily.rodriguez@sangam.edu",
    role: "teacher",
    subject: "English",
    school: "Jefferson Academy",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 4.9,
    lessonsCreated: 15,
    lessonsForks: 63
  }
];

// Students
export const students: User[] = [
  { id: 101, name: "Alex Martinez", email: "alex.m@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face", grade: "A-", gradeLevel: "8th Grade", completionRate: 92 },
  { id: 102, name: "Emma Chen", email: "emma.c@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face", grade: "A", gradeLevel: "8th Grade", completionRate: 98 },
  { id: 103, name: "James Wilson", email: "james.w@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face", grade: "B+", gradeLevel: "8th Grade", completionRate: 85 },
  { id: 104, name: "Sophia Lee", email: "sophia.l@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face", grade: "A", gradeLevel: "8th Grade", completionRate: 96 },
  { id: 105, name: "Lucas Brown", email: "lucas.b@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face", grade: "B", gradeLevel: "8th Grade", completionRate: 78 },
  { id: 106, name: "Olivia Davis", email: "olivia.d@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face", grade: "C+", gradeLevel: "8th Grade", completionRate: 65 },
  { id: 107, name: "Noah Garcia", email: "noah.g@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face", grade: "B-", gradeLevel: "8th Grade", completionRate: 72 },
  { id: 108, name: "Ava Thompson", email: "ava.t@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face", grade: "A-", gradeLevel: "8th Grade", completionRate: 88 },
  { id: 109, name: "Ethan White", email: "ethan.w@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face", grade: "D+", gradeLevel: "8th Grade", completionRate: 45 },
  { id: 110, name: "Isabella Clark", email: "isabella.c@student.edu", role: "student", avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face", grade: "B+", gradeLevel: "8th Grade", completionRate: 82 },
];

// Courses
export const courses: Course[] = [
  {
    id: 1,
    name: "Period 3 - 8th Grade Algebra",
    code: "ALG-803",
    teacher: "Sarah Johnson",
    teacherId: 1,
    studentCount: 28,
    color: "#4F46E5",
    activeAssignments: 5,
    avgPerformance: 78,
    period: "3rd Period"
  },
  {
    id: 2,
    name: "Period 5 - 7th Grade Pre-Algebra",
    code: "PRE-705",
    teacher: "Sarah Johnson",
    teacherId: 1,
    studentCount: 24,
    color: "#10B981",
    activeAssignments: 3,
    avgPerformance: 82,
    period: "5th Period"
  },
  {
    id: 3,
    name: "Period 7 - 8th Grade Geometry",
    code: "GEO-807",
    teacher: "Sarah Johnson",
    teacherId: 1,
    studentCount: 26,
    color: "#F59E0B",
    activeAssignments: 4,
    avgPerformance: 75,
    period: "7th Period"
  }
];

// Lessons
export const lessons: Lesson[] = [
  {
    id: 1,
    title: "Introduction to Fractions",
    subject: "Math",
    grade: "7th Grade",
    creatorId: 1,
    creator: "Sarah Johnson",
    creatorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    creatorSchool: "Lincoln Middle School",
    thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=300&fit=crop",
    description: "A comprehensive visual introduction to fractions using real-world examples like pizza slices, chocolate bars, and pie charts. Students will learn to identify, compare, and work with basic fractions through interactive activities.",
    masteryRate: 78,
    rating: 4.8,
    forkCount: 32,
    studentCount: 1247,
    viewCount: 2890,
    sections: [
      { id: 1, type: "video", title: "What Are Fractions?", duration: "5 min", videoUrl: "#" },
      { id: 2, type: "activity", title: "Pizza Fraction Builder", duration: "10 min" },
      { id: 3, type: "reading", title: "Fraction Vocabulary", duration: "5 min" },
      { id: 4, type: "quiz", title: "Practice Problems", duration: "15 min", questions: [] }
    ],
    aiInsight: "Works best with visual learners. Students spend extra time on vocabulary section.",
    tags: ["visual-learning", "hands-on", "beginner-friendly", "interactive"],
    objectives: [
      "Understand fractions as parts of a whole",
      "Identify numerator and denominator",
      "Compare fractions with same denominators",
      "Apply fractions to real-world situations"
    ],
    materials: ["Paper", "Scissors", "Colored pencils", "Fraction circles (printable)"],
    timeRequired: "45 minutes",
    lastUpdated: "2 weeks ago",
    version: "3.2"
  },
  {
    id: 2,
    title: "The Water Cycle Explained",
    subject: "Science",
    grade: "6th Grade",
    creatorId: 2,
    creator: "Michael Chen",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    creatorSchool: "Washington High School",
    thumbnail: "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?w=400&h=300&fit=crop",
    description: "An engaging exploration of Earth's water cycle through animations, experiments, and real-world observations. Students will trace water's journey from evaporation to precipitation.",
    masteryRate: 85,
    rating: 4.9,
    forkCount: 45,
    studentCount: 2156,
    viewCount: 4230,
    sections: [
      { id: 1, type: "video", title: "Journey of a Water Droplet", duration: "8 min", videoUrl: "#" },
      { id: 2, type: "activity", title: "Build Your Own Water Cycle", duration: "20 min" },
      { id: 3, type: "quiz", title: "Cycle Check", duration: "10 min", questions: [] }
    ],
    aiInsight: "Highly effective for kinesthetic learners. The experiment section drives 92% engagement.",
    tags: ["experiments", "environmental", "visual", "hands-on"],
    objectives: [
      "Describe the four stages of the water cycle",
      "Explain evaporation and condensation",
      "Understand precipitation patterns"
    ],
    materials: ["Plastic container", "Hot water", "Ice cubes", "Blue food coloring"],
    timeRequired: "50 minutes",
    lastUpdated: "1 week ago",
    version: "2.5"
  },
  {
    id: 3,
    title: "Solving Linear Equations",
    subject: "Math",
    grade: "8th Grade",
    creatorId: 1,
    creator: "Sarah Johnson",
    creatorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    creatorSchool: "Lincoln Middle School",
    thumbnail: "https://images.unsplash.com/photo-1596495577886-d920f1fb7238?w=400&h=300&fit=crop",
    description: "Master the art of solving one-step and two-step linear equations through step-by-step guided practice and real-world problem solving.",
    masteryRate: 72,
    rating: 4.6,
    forkCount: 28,
    studentCount: 987,
    viewCount: 1654,
    sections: [
      { id: 1, type: "video", title: "What is an Equation?", duration: "6 min", videoUrl: "#" },
      { id: 2, type: "reading", title: "The Balance Method", duration: "8 min" },
      { id: 3, type: "activity", title: "Equation Balance Game", duration: "15 min" },
      { id: 4, type: "quiz", title: "Solve These Equations", duration: "20 min", questions: [] }
    ],
    aiInsight: "Students who use the balance visualization score 25% higher on the quiz.",
    tags: ["algebra", "problem-solving", "step-by-step", "gamified"],
    objectives: [
      "Understand the concept of equality",
      "Solve one-step equations",
      "Solve two-step equations",
      "Check solutions"
    ],
    materials: ["Calculator", "Graph paper", "Equation balance app (optional)"],
    timeRequired: "55 minutes",
    lastUpdated: "3 days ago",
    version: "4.1"
  },
  {
    id: 4,
    title: "Shakespeare's Sonnets",
    subject: "English",
    grade: "9th Grade",
    creatorId: 3,
    creator: "Emily Rodriguez",
    creatorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    creatorSchool: "Jefferson Academy",
    thumbnail: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=300&fit=crop",
    description: "Explore the beauty of Shakespearean sonnets through analysis, performance, and creative writing. Students will learn iambic pentameter and write their own sonnets.",
    masteryRate: 81,
    rating: 4.7,
    forkCount: 19,
    studentCount: 743,
    viewCount: 1287,
    sections: [
      { id: 1, type: "video", title: "The Life of Shakespeare", duration: "7 min", videoUrl: "#" },
      { id: 2, type: "reading", title: "Sonnet 18 Analysis", duration: "15 min" },
      { id: 3, type: "activity", title: "Write Your Own Sonnet", duration: "25 min" },
      { id: 4, type: "quiz", title: "Poetry Terms Quiz", duration: "10 min", questions: [] }
    ],
    aiInsight: "Performance readings increase engagement by 40%. Add audio recordings if possible.",
    tags: ["poetry", "creative-writing", "classic-literature", "performance"],
    objectives: [
      "Identify sonnet structure",
      "Understand iambic pentameter",
      "Analyze poetic devices",
      "Compose original poetry"
    ],
    materials: ["Poetry anthology", "Blank verse template", "Recording device (optional)"],
    timeRequired: "60 minutes",
    lastUpdated: "1 month ago",
    version: "2.0"
  },
  {
    id: 5,
    title: "Introduction to Photosynthesis",
    subject: "Science",
    grade: "7th Grade",
    creatorId: 2,
    creator: "Michael Chen",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    creatorSchool: "Washington High School",
    thumbnail: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
    description: "Discover how plants make their own food through photosynthesis. This lesson includes interactive diagrams, experiments, and real-world applications.",
    masteryRate: 76,
    rating: 4.5,
    forkCount: 37,
    studentCount: 1834,
    viewCount: 3421,
    sections: [
      { id: 1, type: "video", title: "The Magic of Leaves", duration: "6 min", videoUrl: "#" },
      { id: 2, type: "reading", title: "The Photosynthesis Equation", duration: "10 min" },
      { id: 3, type: "activity", title: "Leaf Chromatography Lab", duration: "25 min" },
      { id: 4, type: "quiz", title: "Check Your Understanding", duration: "12 min", questions: [] }
    ],
    aiInsight: "The chromatography lab is the highlight. 95% of students rate it their favorite part.",
    tags: ["biology", "experiments", "plants", "hands-on"],
    objectives: [
      "Explain the photosynthesis process",
      "Identify the role of chlorophyll",
      "Understand the importance for ecosystems"
    ],
    materials: ["Leaves", "Rubbing alcohol", "Filter paper", "Jars"],
    timeRequired: "55 minutes",
    lastUpdated: "2 weeks ago",
    version: "3.0"
  },
  {
    id: 6,
    title: "Graphing on the Coordinate Plane",
    subject: "Math",
    grade: "6th Grade",
    creatorId: 1,
    creator: "Sarah Johnson",
    creatorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    creatorSchool: "Lincoln Middle School",
    thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=300&fit=crop",
    description: "Learn to plot points, identify coordinates, and create shapes on the coordinate plane through treasure hunt activities and pixel art challenges.",
    masteryRate: 83,
    rating: 4.8,
    forkCount: 41,
    studentCount: 1523,
    viewCount: 2876,
    sections: [
      { id: 1, type: "video", title: "Meet the Coordinate Plane", duration: "5 min", videoUrl: "#" },
      { id: 2, type: "activity", title: "Coordinate Treasure Hunt", duration: "15 min" },
      { id: 3, type: "activity", title: "Pixel Art Challenge", duration: "20 min" },
      { id: 4, type: "quiz", title: "Plot These Points", duration: "10 min", questions: [] }
    ],
    aiInsight: "Pixel art activity drives 98% completion. Consider making it the intro hook.",
    tags: ["geometry", "coordinates", "gamified", "creative"],
    objectives: [
      "Identify the four quadrants",
      "Plot ordered pairs accurately",
      "Read coordinates from a graph"
    ],
    materials: ["Graph paper", "Colored pencils", "Ruler"],
    timeRequired: "50 minutes",
    lastUpdated: "4 days ago",
    version: "2.8"
  }
];

// Assignments
export const assignments: Assignment[] = [
  {
    id: 1,
    title: "Fractions Quiz",
    type: "quiz",
    courseId: 1,
    dueDate: "2024-01-22",
    assignedDate: "2024-01-15",
    points: 100,
    submittedCount: 18,
    totalCount: 28,
    description: "Complete the fractions lesson and take the quiz"
  },
  {
    id: 2,
    title: "Linear Equations Worksheet",
    type: "assignment",
    courseId: 1,
    dueDate: "2024-01-23",
    assignedDate: "2024-01-18",
    points: 50,
    submittedCount: 12,
    totalCount: 28,
    description: "Solve 20 linear equation problems"
  },
  {
    id: 3,
    title: "Pre-Algebra Unit Test",
    type: "quiz",
    courseId: 2,
    dueDate: "2024-01-25",
    assignedDate: "2024-01-20",
    points: 150,
    submittedCount: 5,
    totalCount: 24,
    description: "Comprehensive test covering units 1-3"
  }
];

// Notifications
export const teacherNotifications: Notification[] = [
  {
    id: 1,
    type: "submission",
    title: "New Submissions",
    message: "5 students submitted Fractions Quiz",
    timestamp: "10 minutes ago",
    read: false
  },
  {
    id: 2,
    type: "fork",
    title: "Lesson Forked",
    message: "Your 'Introduction to Fractions' was forked by Maria Santos",
    timestamp: "1 hour ago",
    read: false
  },
  {
    id: 3,
    type: "help",
    title: "Students Need Help",
    message: "3 students haven't started the current lesson",
    timestamp: "2 hours ago",
    read: true
  },
  {
    id: 4,
    type: "fork",
    title: "Lesson Popular",
    message: "Your lesson reached 1000+ students!",
    timestamp: "Yesterday",
    read: true
  }
];

export const studentNotifications: Notification[] = [
  {
    id: 1,
    type: "announcement",
    title: "New Assignment",
    message: "Mrs. Johnson posted: Fractions Quiz due tomorrow",
    timestamp: "1 hour ago",
    read: false
  },
  {
    id: 2,
    type: "grade",
    title: "Grade Posted",
    message: "You received 92% on Linear Equations",
    timestamp: "3 hours ago",
    read: false
  },
  {
    id: 3,
    type: "reminder",
    title: "Due Soon",
    message: "Reminder: Pre-Algebra worksheet due in 2 days",
    timestamp: "Yesterday",
    read: true
  }
];

// Analytics Data
export const analyticsData = {
  classAverage: 78,
  completionRate: 85,
  atRiskStudents: 3,
  engagement: 89,
  trendChange: 12,
  studentPerformance: [
    { range: "A (90-100%)", count: 8, color: "#10B981" },
    { range: "B (80-89%)", count: 12, color: "#4F46E5" },
    { range: "C (70-79%)", count: 6, color: "#F59E0B" },
    { range: "D (60-69%)", count: 2, color: "#EF4444" }
  ],
  aiUsage: {
    totalStudents: 27,
    studentsUsedAI: 12,
    avgInteractions: 3.5,
    effectiveUseRate: 78
  },
  weeklyProgress: [
    { week: "Week 1", mastery: 65, completion: 78 },
    { week: "Week 2", mastery: 68, completion: 82 },
    { week: "Week 3", mastery: 72, completion: 85 },
    { week: "Week 4", mastery: 75, completion: 88 },
    { week: "Week 5", mastery: 78, completion: 85 }
  ],
  lessonEngagement: [
    { section: "Introduction", avgTime: 5, expectedTime: 5, score: 92 },
    { section: "Visual Models", avgTime: 12, expectedTime: 10, score: 78 },
    { section: "Vocabulary", avgTime: 8, expectedTime: 5, score: 65 },
    { section: "Practice Quiz", avgTime: 18, expectedTime: 15, score: 82 }
  ]
};

// AI Insights
export const aiInsights: Array<{
  id: number;
  type: 'struggling' | 'success' | 'suggestion';
  title: string;
  description: string;
  action: string;
  actionUrl: string;
}> = [
  {
    id: 1,
    type: "struggling" as const,
    title: "Students Struggling with Section 3",
    description: "In your Fractions lesson, students spent 2x longer on Section 3. 12 teachers modified this section successfully.",
    action: "See What Worked",
    actionUrl: "#"
  },
  {
    id: 2,
    type: "success" as const,
    title: "Your Pizza Activity is a Hit!",
    description: "Students who complete the Pizza Fraction Builder score 23% higher on the quiz. Consider making it required.",
    action: "View Analytics",
    actionUrl: "#"
  },
  {
    id: 3,
    type: "suggestion" as const,
    title: "Add Warm-Up Activity",
    description: "8 teachers who forked your lesson added a 3-minute warm-up and saw 15% higher engagement.",
    action: "See Examples",
    actionUrl: "#"
  }
];

// Student progress for student dashboard
export const studentProgress: StudentProgress[] = [
  { lessonId: 1, lessonTitle: "Introduction to Fractions", progress: 100, status: "completed", score: 85, completedAt: "2024-01-18" },
  { lessonId: 3, lessonTitle: "Solving Linear Equations", progress: 65, status: "in-progress" },
  { lessonId: 6, lessonTitle: "Graphing on the Coordinate Plane", progress: 0, status: "not-started" }
];

// Version history for lessons
export const lessonVersions = [
  {
    version: "3.2",
    date: "2 weeks ago",
    author: "Sarah Johnson",
    changes: "Added pizza builder activity, rewrote Question 7",
    performance: { before: 72, after: 78 },
    current: true
  },
  {
    version: "3.1",
    date: "3 months ago",
    author: "Sarah Johnson",
    changes: "Simplified intro video, added vocabulary section",
    performance: { before: 68, after: 72 },
    current: false
  },
  {
    version: "3.0",
    date: "5 months ago",
    author: "Sarah Johnson",
    changes: "Major rewrite with new activities",
    performance: { before: 62, after: 68 },
    current: false
  },
  {
    version: "1.0",
    date: "8 months ago",
    author: "Sarah Johnson",
    changes: "Original version",
    performance: { before: 0, after: 62 },
    current: false
  }
];

// Teacher reviews
export const lessonReviews = [
  {
    id: 1,
    teacherId: 2,
    teacherName: "Michael Chen",
    teacherAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    teacherSchool: "Washington High School",
    rating: 5,
    date: "1 week ago",
    comment: "This lesson was perfect for my visual learners! I added a soccer analogy for my sports-loving students and saw even better results. Highly recommend the pizza activity.",
    helpful: 12
  },
  {
    id: 2,
    teacherId: 3,
    teacherName: "Emily Rodriguez",
    teacherAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    teacherSchool: "Jefferson Academy",
    rating: 4,
    date: "2 weeks ago",
    comment: "Great foundation lesson. I would suggest adding more challenging problems at the end for advanced students. The vocabulary section could use some simplification.",
    helpful: 8
  },
  {
    id: 3,
    teacherId: 4,
    teacherName: "David Park",
    teacherAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    teacherSchool: "Riverside Middle School",
    rating: 5,
    date: "1 month ago",
    comment: "My students loved the hands-on activities! The mastery rate in my class was even higher than the network average. Will definitely use more lessons from Sarah.",
    helpful: 15
  }
];
