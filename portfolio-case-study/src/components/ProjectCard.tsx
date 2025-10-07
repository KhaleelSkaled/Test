import Link from 'next/link';

interface ProjectCardProps {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
}

const ProjectCard = ({ slug, title, summary, tags }: ProjectCardProps) => {
  return (
    <Link
      href={`/project/${slug}`}
      className="block bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-xl hover:border-blue-500 dark:hover:border-blue-400 transition-all duration-300 transform hover:-translate-y-1"
    >
      <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">{summary}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-sm font-medium px-2.5 py-0.5 rounded-full">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
};

export default ProjectCard;