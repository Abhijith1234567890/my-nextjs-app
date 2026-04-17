export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center p-4">
      <p className="text-sm">
        {new Date().getFullYear()} BlogApp. All rights reserved
      </p>

      <p className="text-xs text-gray-400 mt-1">
        Built with Next.js Tailwind CSS
      </p>
    </footer>
  );
}
