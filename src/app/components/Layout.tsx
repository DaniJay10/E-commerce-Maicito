import { Outlet, Link, useLocation } from "react-router";
import { ShoppingCart, User } from "lucide-react";
import { useCart } from "./CartContext";
import { Toaster } from "sonner";

export function Layout() {
  const location = useLocation();
  const { items } = useCart();
  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-[#E5DE29] sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="text-2xl font-bold text-[#2F6B3D]">Maicito</div>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className={`px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === "/"
                    ? "bg-[#2F6B3D] text-white"
                    : "text-gray-800 hover:bg-[#FDF9C9]"
                }`}
              >Inicio</Link>
              <Link
                to="/cart"
                className={`px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === "/cart"
                    ? "bg-[#2F6B3D] text-white"
                    : "text-gray-800 hover:bg-[#FDF9C9]"
                }`}
              >
                Carrito
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              <Link
                to="/cart"
                className="relative p-2 rounded-full hover:bg-[#FDF9C9] transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-gray-800" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#2F6B3D] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemsCount}
                  </span>
                )}
              </Link>

              <Link
                to="/login"
                className="p-2 rounded-full hover:bg-[#FDF9C9] transition-colors"
              >
                <User className="w-6 h-6 text-gray-800" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-[#2F6B3D] mb-3">Maicito</h3>
              <p className="text-sm text-gray-600">
                Tu supermercado online de confianza
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Información</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Sobre nosotros</li>
                <li>Términos y condiciones</li>
                <li>Política de privacidad</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Contacto</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>Email: info@maicito.com</li>
                <li>Teléfono: +57 300 123 4567</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-4 border-t border-gray-200 text-center text-sm text-gray-500">
            © 2026 Maicito. Todos los derechos reservados.
          </div>
        </div>
      </footer>
      <Toaster position="bottom-right" richColors closeButton />
    </div>
  );
}
