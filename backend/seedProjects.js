import Project from './models/Project.js'

const initialProjects = [
  {
    title: 'Leaf-Link',
    description: 'An agriculture disease detection platform that identifies leaf diseases and provides practical treatment recommendations.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'TensorFlow'],
    image: '/projects/leaf-link.svg',
    githubUrl: 'https://github.com/',
    liveUrl: '',
    status: 'In Development',
  },
  {
    title: 'Doctor Appointment Booking System',
    description: 'A full stack appointment booking experience with doctor listings and a simple patient booking flow.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    image: '/projects/doctor-appointments.svg',
    githubUrl: 'https://github.com/',
    liveUrl: '',
    status: 'In Development',
  },
  {
    title: 'Inventory Reorder Alert',
    description: 'A Python tool that checks stock levels against reorder thresholds, flags low and critical items, calculates suggested reorder quantities, exports a restock report, and emails a warehouse alert.',
    technologies: ['Python', 'CSV', 'SMTP'],
    image: '/projects/inventory-reorder.svg',
    githubUrl: 'https://github.com/GnanaAnuAbishek/INVENTORY-REORDER-ALERT',
    liveUrl: '',
    status: 'In Development',
  },
]

export default async function seedProjects() {
  if (await Project.exists()) return
  await Project.insertMany(initialProjects)
  console.log('Initial projects added to MongoDB')
}
