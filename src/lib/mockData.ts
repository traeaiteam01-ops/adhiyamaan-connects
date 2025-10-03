export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  domain: string;
  experience: string;
  salary?: string;
  description: string;
  postedBy: string;
  postedById: string;
  postedDate: string;
  status: 'pending' | 'approved' | 'rejected';
  applicants?: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: 'reunion' | 'webinar' | 'networking' | 'workshop';
  organizer: string;
  organizerId: string;
  maxAttendees?: number;
  currentAttendees: number;
  status: 'pending' | 'approved' | 'rejected';
  image?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  category: 'achievement' | 'announcement' | 'spotlight' | 'general';
  author: string;
  publishedDate: string;
  image?: string;
  featured: boolean;
}

export interface Alumni {
  id: string;
  name: string;
  email: string;
  department: string;
  graduationYear: number;
  currentCompany?: string;
  currentPosition?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  linkedin?: string;
  github?: string;
  twitter?: string;
  status: 'pending' | 'approved' | 'rejected';
}

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'Tech Giants Inc.',
    location: 'Bangalore, India',
    type: 'full-time',
    domain: 'Software Development',
    experience: '5+ years',
    salary: '₹20-30 LPA',
    description: 'Looking for an experienced software engineer with strong backend development skills.',
    postedBy: 'Rajesh Kumar',
    postedById: 'alumni-1',
    postedDate: '2025-09-15',
    status: 'approved',
    applicants: 12,
  },
  {
    id: '2',
    title: 'Data Scientist',
    company: 'Analytics Pro',
    location: 'Mumbai, India',
    type: 'full-time',
    domain: 'Data Science',
    experience: '3+ years',
    salary: '₹18-25 LPA',
    description: 'Join our data science team to work on cutting-edge ML projects.',
    postedBy: 'Priya Sharma',
    postedById: 'alumni-2',
    postedDate: '2025-09-20',
    status: 'approved',
    applicants: 8,
  },
  {
    id: '3',
    title: 'Frontend Developer',
    company: 'WebCraft Solutions',
    location: 'Remote',
    type: 'contract',
    domain: 'Web Development',
    experience: '2+ years',
    salary: '₹15-20 LPA',
    description: 'React and TypeScript expert needed for exciting projects.',
    postedBy: 'Arun Patel',
    postedById: 'alumni-3',
    postedDate: '2025-09-25',
    status: 'pending',
    applicants: 5,
  },
];

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Annual Alumni Reunion 2025',
    description: 'Join us for our grand annual reunion celebrating 50 years of excellence.',
    date: '2025-12-15',
    time: '10:00 AM',
    location: 'ACE Main Campus',
    type: 'reunion',
    organizer: 'Admin Team',
    organizerId: 'admin-1',
    maxAttendees: 500,
    currentAttendees: 234,
    status: 'approved',
  },
  {
    id: '2',
    title: 'Tech Talk: AI & Future of Engineering',
    description: 'Industry experts discuss the role of AI in modern engineering.',
    date: '2025-10-20',
    time: '6:00 PM',
    location: 'Online (Zoom)',
    type: 'webinar',
    organizer: 'Dr. Venkat Raman',
    organizerId: 'alumni-4',
    currentAttendees: 145,
    status: 'approved',
  },
  {
    id: '3',
    title: 'Career Networking Evening',
    description: 'Connect with alumni professionals across various industries.',
    date: '2025-11-05',
    time: '5:00 PM',
    location: 'Hosur, Tamil Nadu',
    type: 'networking',
    organizer: 'Meera Krishnan',
    organizerId: 'alumni-5',
    maxAttendees: 100,
    currentAttendees: 67,
    status: 'approved',
  },
];

export const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'ACE Alumnus Wins National Innovation Award',
    content: 'Our proud alumnus Arjun Reddy (CSE 2015) has been awarded the National Innovation Award for his groundbreaking work in renewable energy solutions.',
    category: 'achievement',
    author: 'Admin',
    publishedDate: '2025-09-28',
    featured: true,
  },
  {
    id: '2',
    title: 'New Collaboration with Tech Industry Leaders',
    content: 'ACE announces strategic partnerships with leading tech companies to enhance student placement opportunities and industry exposure.',
    category: 'announcement',
    author: 'Admin',
    publishedDate: '2025-09-25',
    featured: false,
  },
  {
    id: '3',
    title: 'Alumni Spotlight: From Campus to Silicon Valley',
    content: 'Meet Divya Menon (ECE 2018), who shares her inspiring journey from ACE to becoming a senior engineer at a top Silicon Valley firm.',
    category: 'spotlight',
    author: 'Admin',
    publishedDate: '2025-09-20',
    featured: true,
  },
];

export const mockAlumni: Alumni[] = [
  {
    id: 'alumni-1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    department: 'Computer Science & Engineering',
    graduationYear: 2018,
    currentCompany: 'Tech Giants Inc.',
    currentPosition: 'Senior Software Engineer',
    location: 'Bangalore, India',
    bio: 'Passionate about building scalable systems and mentoring junior developers.',
    skills: ['Java', 'Spring Boot', 'Microservices', 'AWS'],
    linkedin: 'linkedin.com/in/rajeshkumar',
    status: 'approved',
  },
  {
    id: 'alumni-2',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    department: 'Computer Science & Engineering',
    graduationYear: 2019,
    currentCompany: 'Analytics Pro',
    currentPosition: 'Data Scientist',
    location: 'Mumbai, India',
    bio: 'ML enthusiast working on predictive analytics and NLP.',
    skills: ['Python', 'TensorFlow', 'Machine Learning', 'NLP'],
    linkedin: 'linkedin.com/in/priyasharma',
    status: 'approved',
  },
  {
    id: 'alumni-3',
    name: 'Arun Patel',
    email: 'arun.patel@email.com',
    department: 'Electronics & Communication',
    graduationYear: 2020,
    currentCompany: 'WebCraft Solutions',
    currentPosition: 'Frontend Developer',
    location: 'Pune, India',
    bio: 'Creating beautiful and performant web experiences.',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    github: 'github.com/arunpatel',
    status: 'approved',
  },
  {
    id: 'alumni-4',
    name: 'Meera Krishnan',
    email: 'meera.k@email.com',
    department: 'Mechanical Engineering',
    graduationYear: 2017,
    currentCompany: 'AutoTech Industries',
    currentPosition: 'Design Engineer',
    location: 'Chennai, India',
    skills: ['CAD', 'AutoCAD', 'SolidWorks', 'Product Design'],
    status: 'approved',
  },
  {
    id: 'alumni-5',
    name: 'Karthik Venkat',
    email: 'karthik.v@email.com',
    department: 'Electrical & Electronics',
    graduationYear: 2019,
    currentCompany: 'PowerGrid Solutions',
    currentPosition: 'Systems Engineer',
    location: 'Hyderabad, India',
    skills: ['Power Systems', 'MATLAB', 'Control Systems'],
    status: 'approved',
  },
];
