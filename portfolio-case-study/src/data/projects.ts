export interface Project {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  content: string;
}

export const projects: Project[] = [
  {
    slug: 'project-one',
    title: 'Project One',
    summary: 'A brief summary of the first project.',
    tags: ['React', 'Next.js', 'Tailwind CSS'],
    content: 'Full markdown content for project one...',
  },
  {
    slug: 'project-two',
    title: 'Project Two',
    summary: 'A brief summary of the second project.',
    tags: ['TypeScript', 'Node.js', 'Express'],
    content: 'Full markdown content for project two...',
  },
  {
    slug: 'project-three',
    title: 'Project Three',
    summary: 'A brief summary of the third project.',
    tags: ['Python', 'Django', 'PostgreSQL'],
    content: 'Full markdown content for project three...',
  },
];