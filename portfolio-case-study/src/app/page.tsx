import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';

export default function Home() {
  return (
    <div>
      <section className="text-center my-16 md:my-24">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">John Doe</h1>
        <p className="text-xl md:text-2xl mt-4 text-gray-600 dark:text-gray-400">Software Engineer & Web Developer</p>
        <p className="mt-8 max-w-3xl mx-auto text-lg text-gray-700 dark:text-gray-300">
          I build high-quality web applications with a focus on user experience and performance. Below are some of my projects.
        </p>
      </section>

      <section id="projects" className="my-16 md:my-24">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-gray-100">My Work</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </section>

      <section id="contact" className="my-16 md:my-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 text-gray-900 dark:text-gray-100">Get In Touch</h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-300 mb-8">
          I'm currently available for freelance work. If you have a project in mind, I'd love to hear from you.
        </p>
        <a
          href="mailto:contact@johndoe.com"
          className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors"
        >
          Email Me
        </a>
      </section>
    </div>
  );
}