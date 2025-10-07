import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: { params: { slug:string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="my-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100">{project.title}</h1>
        <div className="flex flex-wrap gap-2 justify-center mt-4">
          {project.tags.map((tag) => (
            <span key={tag} className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-sm font-medium px-2.5 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <article className="prose lg:prose-xl dark:prose-invert mx-auto">
        <p>{project.content}</p>
      </article>

      <div className="text-center mt-12">
        <Link
          href="/#projects"
          className="inline-block bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold py-3 px-6 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          &larr; Back to Projects
        </Link>
      </div>
    </div>
  );
}