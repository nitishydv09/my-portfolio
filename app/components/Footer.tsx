export default function Footer() {
  return (
    <footer className="py-8 px-4 bg-gray-900 text-white text-center">
      <p className="mb-2">
        &copy; {new Date().getFullYear()} John Doe. All rights reserved.
      </p>
      <p className="text-gray-400 text-sm">
        Built with Next.js, TypeScript & Tailwind CSS
      </p>
    </footer>
  );
}
