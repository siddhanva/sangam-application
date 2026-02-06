// Detailed lesson insights data for analytics
export interface LessonInsight {
  id: string;
  lessonId: number;
  type: 'struggle' | 'error' | 'drop-off' | 'positive';
  title: string;
  description: string;
  metric: string;
  severity: 'high' | 'medium' | 'low';
  suggestedFix?: {
    type: 'supplementary-video' | 'practice-problems' | 'reading' | 'activity';
    title: string;
    description: string;
  };
}

export interface CourseLessonLink {
  courseId: number;
  lessonId: number;
  assignedDate: string;
  dueDate: string;
  completionCount: number;
  totalStudents: number;
}

// Link lessons to specific courses/periods
export const courseLessonLinks: CourseLessonLink[] = [
  { courseId: 1, lessonId: 1, assignedDate: "2024-01-10", dueDate: "2024-01-17", completionCount: 23, totalStudents: 28 },
  { courseId: 1, lessonId: 3, assignedDate: "2024-01-18", dueDate: "2024-01-25", completionCount: 18, totalStudents: 28 },
  { courseId: 1, lessonId: 6, assignedDate: "2024-01-26", dueDate: "2024-02-02", completionCount: 12, totalStudents: 28 },
  { courseId: 2, lessonId: 1, assignedDate: "2024-01-12", dueDate: "2024-01-19", completionCount: 20, totalStudents: 24 },
  { courseId: 2, lessonId: 5, assignedDate: "2024-01-20", dueDate: "2024-01-27", completionCount: 15, totalStudents: 24 },
  { courseId: 3, lessonId: 3, assignedDate: "2024-01-15", dueDate: "2024-01-22", completionCount: 22, totalStudents: 26 },
  { courseId: 3, lessonId: 6, assignedDate: "2024-01-23", dueDate: "2024-01-30", completionCount: 19, totalStudents: 26 },
];

// Per-lesson insights showing what students struggle with
export const lessonInsights: Record<number, LessonInsight[]> = {
  1: [
    {
      id: 'frac-q7',
      lessonId: 1,
      type: 'error',
      title: 'Students consistently get Question 7 wrong',
      description: '68% of students answer incorrectly when converting mixed numbers to improper fractions. Most select the option that just multiplies the whole number by the numerator.',
      metric: '68% incorrect',
      severity: 'high',
      suggestedFix: {
        type: 'supplementary-video',
        title: 'Mixed Numbers to Improper Fractions - Visual Walkthrough',
        description: 'Create a 3-minute video showing the step-by-step conversion process using pie diagrams and number lines.'
      }
    },
    {
      id: 'frac-vocab',
      lessonId: 1,
      type: 'struggle',
      title: 'Students spend 2x longer on vocabulary section',
      description: 'The Fraction Vocabulary section takes students an average of 10 minutes instead of the expected 5. Terms like "numerator" and "denominator" cause the most confusion.',
      metric: '2x expected time',
      severity: 'medium',
      suggestedFix: {
        type: 'supplementary-video',
        title: 'Fraction Vocabulary Made Simple',
        description: 'Create a quick animated explainer that uses memorable analogies (numerator = "number on top" = "how many slices you eat").'
      }
    },
    {
      id: 'frac-drop',
      lessonId: 1,
      type: 'drop-off',
      title: '15% of students drop off before the quiz',
      description: 'Students who skip the Pizza Fraction Builder activity are 3x more likely to not reach the quiz section.',
      metric: '15% drop-off',
      severity: 'medium',
      suggestedFix: {
        type: 'activity',
        title: 'Quick Fraction Check-In',
        description: 'Add a 2-minute checkpoint activity before the quiz to re-engage students who skipped the builder.'
      }
    },
    {
      id: 'frac-pos',
      lessonId: 1,
      type: 'positive',
      title: 'Pizza Fraction Builder drives high scores',
      description: 'Students who complete the Pizza Fraction Builder score 23% higher on the quiz.',
      metric: '+23% quiz score',
      severity: 'low',
    }
  ],
  3: [
    {
      id: 'lin-balance',
      lessonId: 3,
      type: 'struggle',
      title: 'Students struggle with two-step equations',
      description: 'While 90% master one-step equations, only 52% correctly solve two-step equations on the first attempt. Most errors involve incorrect order of operations.',
      metric: '52% first-attempt success',
      severity: 'high',
      suggestedFix: {
        type: 'supplementary-video',
        title: 'Two-Step Equations: Order Matters',
        description: 'Create a video showing side-by-side comparisons of correct vs incorrect solving order, with the balance beam visual.'
      }
    },
    {
      id: 'lin-neg',
      lessonId: 3,
      type: 'error',
      title: 'Negative number operations cause errors',
      description: '45% of students make sign errors when dividing by negative numbers. This is the #1 source of incorrect answers in the practice quiz.',
      metric: '45% sign errors',
      severity: 'high',
      suggestedFix: {
        type: 'supplementary-video',
        title: 'Negative Numbers in Equations - Common Mistakes',
        description: 'Create a short video highlighting the top 3 sign errors students make and how to avoid them with a simple checklist.'
      }
    },
    {
      id: 'lin-check',
      lessonId: 3,
      type: 'drop-off',
      title: 'Students skip the "Check Your Answer" step',
      description: 'Only 30% of students substitute their answer back into the original equation to verify. Those who do check score 15% higher.',
      metric: '70% skip verification',
      severity: 'medium',
      suggestedFix: {
        type: 'practice-problems',
        title: 'Verify & Fix Practice Set',
        description: 'Add a section where students are given pre-solved equations (some wrong) and must check and correct them.'
      }
    }
  ],
  5: [
    {
      id: 'photo-eq',
      lessonId: 5,
      type: 'error',
      title: 'Students confuse the photosynthesis equation',
      description: '55% of students swap the reactants and products in the photosynthesis equation. They frequently confuse CO₂ + H₂O → C₆H₁₂O₆ + O₂ with cellular respiration.',
      metric: '55% mix up reactants/products',
      severity: 'high',
      suggestedFix: {
        type: 'supplementary-video',
        title: 'Photosynthesis vs Respiration - Never Confuse Again',
        description: 'Create a comparison video with a memorable mnemonic device and side-by-side equation breakdown.'
      }
    },
    {
      id: 'photo-chloro',
      lessonId: 5,
      type: 'struggle',
      title: 'Chlorophyll role is unclear to many students',
      description: '40% of students cannot explain why chlorophyll is important. They know it makes plants green but don\'t connect it to light absorption.',
      metric: '40% incomplete understanding',
      severity: 'medium',
      suggestedFix: {
        type: 'supplementary-video',
        title: 'Chlorophyll: The Solar Panel of Plants',
        description: 'Create an animated video comparing chlorophyll to solar panels, showing how it captures light energy.'
      }
    }
  ],
  6: [
    {
      id: 'coord-neg',
      lessonId: 6,
      type: 'error',
      title: 'Students mix up x and y coordinates',
      description: '38% of students reverse the order of coordinates, plotting (3,5) as (5,3). This is especially common in Quadrants II and III.',
      metric: '38% coordinate reversal',
      severity: 'high',
      suggestedFix: {
        type: 'supplementary-video',
        title: 'X Comes First! Coordinate Order Made Easy',
        description: 'Create a video with the "walk before you climb" mnemonic - go along the hallway (x) then up the stairs (y).'
      }
    },
    {
      id: 'coord-neg-quad',
      lessonId: 6,
      type: 'struggle',
      title: 'Negative coordinates in Quadrants II-IV confuse students',
      description: 'Students perform well in Quadrant I but accuracy drops to 55% in Quadrants II-IV where negative numbers are involved.',
      metric: '55% accuracy in Q2-Q4',
      severity: 'medium',
      suggestedFix: {
        type: 'supplementary-video',
        title: 'All Four Quadrants - Negative Coordinate Guide',
        description: 'Create a video walking through plotting points in each quadrant with color-coded signs (+/-).'
      }
    }
  ]
};
