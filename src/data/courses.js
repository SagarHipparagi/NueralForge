export const courses = [
  {
    id: '1',
    title: 'Data Science Bootcamp',
    description: 'Learn Python, Machine Learning, and build real-world AI projects from scratch.',
    instructor: 'Dr. John Doe',
    price: '$199',
    duration: '8 weeks',
    level: 'Beginner to Advanced',
    rating: 4.8,
    reviews: 1240,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
    curriculum: [
      { module: 'Module 1: Intro to Python', content: 'Variables, loops, and data structures.' },
      { module: 'Module 2: Data Analysis', content: 'Pandas, NumPy, and Data Cleaning.' },
      { module: 'Module 3: Machine Learning', content: 'Scikit-learn, Regression, and Classification.' }
    ]
  },
  {
    id: '2',
    title: 'Full-Stack Web Development',
    description: 'Master React, Node.js, and scaling production-ready web applications.',
    instructor: 'Jane Smith',
    price: '$149',
    duration: '6 weeks',
    level: 'Intermediate',
    rating: 4.9,
    reviews: 890,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    curriculum: [
      { module: 'Module 1: Advanced React', content: 'Hooks, Context, and State Management.' },
      { module: 'Module 2: Node.js Backend', content: 'Express, REST APIs, and Middleware.' },
      { module: 'Module 3: Database Design', content: 'MongoDB, PostgreSQL, and ORMs.' }
    ]
  },
  {
    id: '3',
    title: 'UI/UX Design Masterclass',
    description: 'Design beautiful, user-centric interfaces using Figma and design thinking.',
    instructor: 'Alice Johnson',
    price: '$99',
    duration: '4 weeks',
    level: 'Beginner',
    rating: 4.7,
    reviews: 560,
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600',
    curriculum: [
      { module: 'Module 1: Design Principles', content: 'Color theory, typography, and spacing.' },
      { module: 'Module 2: Figma Crash Course', content: 'Auto-layout, components, and variables.' },
      { module: 'Module 3: Prototyping', content: 'Animations and user testing.' }
    ]
  },
  {
    id: '4',
    title: 'Cloud Architecture with AWS',
    description: 'Deploy, manage, and scale applications on the world\'s leading cloud platform.',
    instructor: 'Michael Chen',
    price: '$249',
    duration: '10 weeks',
    level: 'Advanced',
    rating: 4.9,
    reviews: 2100,
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
    curriculum: [
      { module: 'Module 1: Core Services', content: 'EC2, S3, and VPCs.' },
      { module: 'Module 2: Serverless', content: 'Lambda, API Gateway, and DynamoDB.' },
      { module: 'Module 3: Security', content: 'IAM, WAF, and best practices.' }
    ]
  }
];

export const faqs = [
  {
    question: 'How long do I have access to the course?',
    answer: 'Once enrolled, you have lifetime access to the course materials, including any future updates.'
  },
  {
    question: 'Do you offer a certificate of completion?',
    answer: 'Yes! Upon finishing all modules and the final project, you will receive a verified certificate that you can add to your LinkedIn profile.'
  },
  {
    question: 'What is your refund policy?',
    answer: 'We offer a 14-day money-back guarantee. If you are not satisfied with the course within the first 14 days, you can request a full refund.'
  },
  {
    question: 'Are there any prerequisites?',
    answer: 'Prerequisites vary by course. Beginner courses require no prior knowledge, while advanced courses will list specific requirements on their detail pages.'
  },
  {
    question: 'Can I interact with the instructor?',
    answer: 'Yes, all our courses include access to a dedicated Q&A section and a private Discord community where instructors answer questions.'
  }
];
