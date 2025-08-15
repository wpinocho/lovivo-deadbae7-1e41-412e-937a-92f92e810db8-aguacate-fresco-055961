import { Leaf } from "lucide-react";

export const Header = () => {
  console.log("Header component rendered");
  
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="text-green-600" size={32} />
            <span className="text-2xl font-bold text-green-800">AguacateShop</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-green-700 hover:text-green-900 transition-colors">
              Inicio
            </a>
            <a href="#" className="text-green-700 hover:text-green-900 transition-colors">
              Productos
            </a>
            <a href="#" className="text-green-700 hover:text-green-900 transition-colors">
              Sobre Nosotros
            </a>
            <a href="#" className="text-green-700 hover:text-green-900 transition-colors">
              Contacto
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};