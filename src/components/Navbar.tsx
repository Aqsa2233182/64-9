import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-indigo-900 via-purple-700 to-pink-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wider animate-pulse">Cosmic AI Hub</h1>
        <div className="space-x-6">
          <Link href="/" className="hover:underline hover:text-yellow-300">Home</Link>
          <Link href="#features" className="hover:underline hover:text-yellow-300">Features</Link>
          <Link href="#projects" className="hover:underline hover:text-yellow-300">Projects</Link>
          <Link href="#contact" className="hover:underline hover:text-yellow-300">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
