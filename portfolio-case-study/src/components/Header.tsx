import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-bold text-gray-800 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400">
          John Doe
        </Link>
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/#projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Projects</Link>
            </li>
            <li>
              <Link href="/#contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;