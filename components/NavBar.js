import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white border-b shadow-sm p-4">
      {/* Conteneur flex centré */}
      <div className="container mx-auto flex justify-center items-center gap-10">
        <Link href="/" className="text-gray-700 hover:text-blue-600 font-semibold transition-colors">
          Accueil
        </Link>

        <Link href="/gestion" className="text-gray-700 hover:text-blue-600 font-semibold transition-colors">
          Gérer mes Annonces
        </Link>

      </div>
    </nav>
  );
}
