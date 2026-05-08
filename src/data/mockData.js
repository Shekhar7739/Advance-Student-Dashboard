// Mock data for the entire student dashboard application

export const studentProfile = {
  name: 'Alex Johnson',
  email: 'alex.johnson@university.edu',
  studentId: 'STU-2024-0847',
  department: 'Computer Science',
  semester: '4th Semester',
  year: '2nd Year',
  avatar: null,
  gpa: 3.78,
  cgpa: 3.65,
  totalCredits: 68,
  skills: [
    { name: 'React.js', level: 85 },
    { name: 'Python', level: 78 },
    { name: 'Data Structures', level: 90 },
    { name: 'Machine Learning', level: 65 },
    { name: 'Database Design', level: 72 },
    { name: 'UI/UX Design', level: 60 },
  ],
  achievements: [
    { title: "Dean's List", icon: '🏆', date: 'Fall 2024' },
    { title: 'Hackathon Winner', icon: '💻', date: 'Mar 2025' },
    { title: 'Perfect Attendance', icon: '⭐', date: 'Spring 2025' },
    { title: 'Research Paper', icon: '📄', date: 'Jan 2025' },
    { title: 'Top 5% Class', icon: '🎯', date: 'Fall 2024' },
    { title: 'Open Source Contributor', icon: '🌟', date: 'Feb 2025' },
  ],
};

export const courses = [
  {
    id: 1,
    name: 'Advanced Web Development',
    code: 'CS401',
    instructor: 'Dr. Sarah Miller',
    progress: 72,
    grade: 'A',
    color: '#8b5cf6',
    schedule: 'Mon, Wed 10:00 AM',
    credits: 4,
    thumbnail: '🌐',
  },
  {
    id: 2,
    name: 'Machine Learning Fundamentals',
    code: 'CS402',
    instructor: 'Prof. James Chen',
    progress: 58,
    grade: 'A-',
    color: '#06b6d4',
    schedule: 'Tue, Thu 2:00 PM',
    credits: 4,
    thumbnail: '🤖',
  },
  {
    id: 3,
    name: 'Database Management Systems',
    code: 'CS403',
    instructor: 'Dr. Emily Watson',
    progress: 85,
    grade: 'A+',
    color: '#10b981',
    schedule: 'Mon, Fri 1:00 PM',
    credits: 3,
    thumbnail: '🗄️',
  },
  {
    id: 4,
    name: 'Computer Networks',
    code: 'CS404',
    instructor: 'Prof. Robert Kim',
    progress: 45,
    grade: 'B+',
    color: '#f59e0b',
    schedule: 'Wed, Fri 11:00 AM',
    credits: 3,
    thumbnail: '🔗',
  },
  {
    id: 5,
    name: 'Software Engineering',
    code: 'CS405',
    instructor: 'Dr. Lisa Park',
    progress: 90,
    grade: 'A',
    color: '#ec4899',
    schedule: 'Tue, Thu 9:00 AM',
    credits: 4,
    thumbnail: '⚙️',
  },
  {
    id: 6,
    name: 'Operating Systems',
    code: 'CS406',
    instructor: 'Prof. Michael Brown',
    progress: 62,
    grade: 'B+',
    color: '#f43f5e',
    schedule: 'Mon, Wed 3:00 PM',
    credits: 3,
    thumbnail: '💻',
  },
];

export const assignments = [
  {
    id: 1,
    title: 'Build REST API with Node.js',
    course: 'Advanced Web Development',
    dueDate: '2026-05-12',
    priority: 'high',
    status: 'in-progress',
    progress: 60,
  },
  {
    id: 2,
    title: 'Neural Network Implementation',
    course: 'Machine Learning Fundamentals',
    dueDate: '2026-05-15',
    priority: 'high',
    status: 'pending',
    progress: 20,
  },
  {
    id: 3,
    title: 'ER Diagram Design',
    course: 'Database Management Systems',
    dueDate: '2026-05-10',
    priority: 'medium',
    status: 'completed',
    progress: 100,
  },
  {
    id: 4,
    title: 'TCP/IP Protocol Analysis',
    course: 'Computer Networks',
    dueDate: '2026-05-18',
    priority: 'medium',
    status: 'pending',
    progress: 0,
  },
  {
    id: 5,
    title: 'Agile Sprint Documentation',
    course: 'Software Engineering',
    dueDate: '2026-05-09',
    priority: 'low',
    status: 'completed',
    progress: 100,
  },
  {
    id: 6,
    title: 'Process Scheduling Simulation',
    course: 'Operating Systems',
    dueDate: '2026-05-20',
    priority: 'high',
    status: 'pending',
    progress: 10,
  },
  {
    id: 7,
    title: 'React Dashboard Project',
    course: 'Advanced Web Development',
    dueDate: '2026-05-25',
    priority: 'high',
    status: 'in-progress',
    progress: 40,
  },
  {
    id: 8,
    title: 'SQL Query Optimization Report',
    course: 'Database Management Systems',
    dueDate: '2026-05-22',
    priority: 'medium',
    status: 'pending',
    progress: 0,
  },
];

export const attendanceData = [
  { subject: 'Advanced Web Development', total: 30, attended: 27, percentage: 90 },
  { subject: 'Machine Learning', total: 28, attended: 22, percentage: 79 },
  { subject: 'Database Management', total: 32, attended: 30, percentage: 94 },
  { subject: 'Computer Networks', total: 26, attended: 18, percentage: 69 },
  { subject: 'Software Engineering', total: 30, attended: 28, percentage: 93 },
  { subject: 'Operating Systems', total: 28, attended: 24, percentage: 86 },
];

export const attendanceMonthly = [
  { month: 'Jan', percentage: 92 },
  { month: 'Feb', percentage: 88 },
  { month: 'Mar', percentage: 85 },
  { month: 'Apr', percentage: 91 },
  { month: 'May', percentage: 87 },
];

export const weeklyStudyData = [
  { day: 'Mon', hours: 5.5 },
  { day: 'Tue', hours: 4.2 },
  { day: 'Wed', hours: 6.8 },
  { day: 'Thu', hours: 3.5 },
  { day: 'Fri', hours: 7.1 },
  { day: 'Sat', hours: 8.0 },
  { day: 'Sun', hours: 4.0 },
];

export const subjectPerformance = [
  { subject: 'Web Dev', score: 92, fullMark: 100 },
  { subject: 'ML', score: 78, fullMark: 100 },
  { subject: 'DBMS', score: 95, fullMark: 100 },
  { subject: 'Networks', score: 70, fullMark: 100 },
  { subject: 'SE', score: 88, fullMark: 100 },
  { subject: 'OS', score: 75, fullMark: 100 },
];

export const assignmentCompletion = [
  { name: 'Completed', value: 3, color: '#10b981' },
  { name: 'In Progress', value: 2, color: '#f59e0b' },
  { name: 'Pending', value: 3, color: '#f43f5e' },
];

export const scheduleData = {
  Monday: [
    { time: '10:00 AM', subject: 'Advanced Web Development', room: 'Room 301', type: 'Lecture' },
    { time: '1:00 PM', subject: 'Database Management', room: 'Lab 102', type: 'Lab' },
    { time: '3:00 PM', subject: 'Operating Systems', room: 'Room 205', type: 'Lecture' },
  ],
  Tuesday: [
    { time: '9:00 AM', subject: 'Software Engineering', room: 'Room 401', type: 'Lecture' },
    { time: '2:00 PM', subject: 'Machine Learning', room: 'Lab 201', type: 'Lab' },
  ],
  Wednesday: [
    { time: '10:00 AM', subject: 'Advanced Web Development', room: 'Lab 301', type: 'Lab' },
    { time: '11:00 AM', subject: 'Computer Networks', room: 'Room 105', type: 'Lecture' },
    { time: '3:00 PM', subject: 'Operating Systems', room: 'Room 205', type: 'Tutorial' },
  ],
  Thursday: [
    { time: '9:00 AM', subject: 'Software Engineering', room: 'Room 401', type: 'Tutorial' },
    { time: '2:00 PM', subject: 'Machine Learning', room: 'Room 201', type: 'Lecture' },
  ],
  Friday: [
    { time: '11:00 AM', subject: 'Computer Networks', room: 'Lab 105', type: 'Lab' },
    { time: '1:00 PM', subject: 'Database Management', room: 'Room 102', type: 'Lecture' },
  ],
};

export const notifications = [
  {
    id: 1,
    type: 'exam',
    title: 'Mid-Term Exam: Machine Learning',
    message: 'Exam scheduled for May 20, 2026 at 10:00 AM in Hall A',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    type: 'assignment',
    title: 'Assignment Due: REST API Project',
    message: 'Due date: May 12, 2026. Submit via the portal.',
    time: '5 hours ago',
    read: false,
  },
  {
    id: 3,
    type: 'event',
    title: 'Tech Talk: Future of AI',
    message: 'Guest speaker Dr. Alan Turing Jr. on May 15 at Auditorium',
    time: '1 day ago',
    read: true,
  },
  {
    id: 4,
    type: 'grade',
    title: 'Grade Published: DBMS Assignment',
    message: 'You scored 95/100 in ER Diagram Design',
    time: '2 days ago',
    read: true,
  },
  {
    id: 5,
    type: 'announcement',
    title: 'Holiday Notice',
    message: 'University will remain closed on May 16 for maintenance',
    time: '3 days ago',
    read: true,
  },
];

export const messages = [
  {
    id: 1,
    sender: 'Dr. Sarah Miller',
    avatar: '👩‍🏫',
    subject: 'Project Feedback',
    preview: 'Great work on the React dashboard! I have some suggestions...',
    time: '10:30 AM',
    unread: true,
  },
  {
    id: 2,
    sender: 'Prof. James Chen',
    avatar: '👨‍🏫',
    subject: 'ML Lab Session',
    preview: 'Tomorrow\'s lab will cover neural network backpropagation...',
    time: '9:15 AM',
    unread: true,
  },
  {
    id: 3,
    sender: 'Study Group',
    avatar: '👥',
    subject: 'Meeting Tomorrow',
    preview: 'Let\'s meet at the library at 4 PM to discuss the project...',
    time: 'Yesterday',
    unread: false,
  },
  {
    id: 4,
    sender: 'Academic Office',
    avatar: '🏛️',
    subject: 'Semester Registration',
    preview: 'Course registration for next semester opens on June 1...',
    time: '2 days ago',
    unread: false,
  },
];

export const quotes = [
  "Education is the most powerful weapon which you can use to change the world. — Nelson Mandela",
  "The beautiful thing about learning is that nobody can take it away from you. — B.B. King",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
  "The only way to do great work is to love what you do. — Steve Jobs",
  "Learning never exhausts the mind. — Leonardo da Vinci",
  "The expert in anything was once a beginner. — Helen Hayes",
  "Education is not preparation for life; education is life itself. — John Dewey",
  "The more that you read, the more things you will know. — Dr. Seuss",
];

export const upcomingExams = [
  { subject: 'Machine Learning', date: 'May 20, 2026', daysLeft: 12 },
  { subject: 'Computer Networks', date: 'May 24, 2026', daysLeft: 16 },
  { subject: 'Operating Systems', date: 'May 28, 2026', daysLeft: 20 },
];
