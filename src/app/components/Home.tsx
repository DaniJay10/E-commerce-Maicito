import { useCart, Product } from "./CartContext";
import { ShoppingCart, Filter, Search, ShoppingBasket, Plus, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

const products: Product[] = [
  {
    id: 1,
    name: "Frutas y Vegetales Frescos",
    price: 19900,
    image: "https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Frutas y Verduras",
  },
  {
    id: 2,
    name: "Naranjas Orgánicas",
    price: 13900,
    image: "https://images.unsplash.com/photo-1610636996379-4d184e2ef20a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Frutas",
  },
  {
    id: 3,
    name: "Puerros Frescos",
    price: 11900,
    image: "https://images.unsplash.com/photo-1760108273146-c1ad5f5bce30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Verduras",
  },
  {
    id: 4,
    name: "Pimientos Verdes",
    price: 9900,
    image: "https://images.unsplash.com/photo-1703113691184-848da8ebd0bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Verduras",
  },
  {
    id: 5,
    name: "Brócoli y Lechugas",
    price: 15900,
    image: "https://images.unsplash.com/photo-1751200365135-9e9eb01a2919?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Verduras",
  },
  {
    id: 6,
    name: "Arándanos Frescos",
    price: 18900,
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Frutas",
  },
  {
    id: 7,
    name: "Naranjas Premium",
    price: 17900,
    image: "https://images.unsplash.com/photo-1621295538579-7fd8bb7a662a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Frutas",
  },
  {
    id: 8,
    name: "Selección de Quesos Artesanales",
    price: 35900,
    image: "https://images.unsplash.com/photo-1775328023998-ca15a5d33738?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Lácteos",
  },
  {
    id: 9,
    name: "Productos Lácteos Variados",
    price: 25900,
    image: "https://images.unsplash.com/photo-1589725268918-d4a75f047fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Lácteos",
  },
  {
    id: 10,
    name: "Quesos Gourmet",
    price: 39900,
    image: "https://images.unsplash.com/photo-1646834220465-dd02fcbe1055?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Lácteos",
  },
  {
    id: 11,
    name: "Plátanos Frescos",
    price: 8900,
    image: "https://images.unsplash.com/photo-1621295125640-f9718568c88c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Frutas",
  },
  {
    id: 12,
    name: "Mercado de Frutas Variadas",
    price: 23900,
    image: "https://images.unsplash.com/photo-1621295112702-f6e5ff69b8a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    category: "Frutas",
  },
];

export function Home() {
  const { addToCart } = useCart();

  return (
    <div className="w-full">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative h-[500px] bg-gradient-to-br from-[#E5DE29] to-[#FDF9C9] overflow-hidden"
      >
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold text-[#2F6B3D] mb-4">Maicito</h1>
                <p className="text-xl text-gray-800 mb-6">Los productos más frescos, directamente a tu puerta</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-[#2F6B3D] text-white px-8 py-4 rounded-xl hover:bg-[#255230] transition-colors shadow-lg"
                >Comprar Ahora</motion.button>
              </motion.div>
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="hidden md:block"
              >
                <img
                  src="https://images.unsplash.com/photo-1771970777765-2453734b268e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
                  alt="Supermercado"
                  className="rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Productos Destacados</h2>
          <p className="text-gray-600 mb-6">Selección premium de productos frescos y de calidad</p>

          <div className="bg-white rounded-xl shadow-md p-4 mb-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                <ShoppingBasket className="w-5 h-5 text-[#2F6B3D]" />
                <Filter className="w-4 h-4 text-[#2F6B3D]" />
              </div>
              <span className="font-semibold text-gray-900">Filtrar productos</span>
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar productos..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                />
              </div>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white">
                <option>Todas las categorías</option>
                <option>Frutas</option>
                <option>Verduras</option>
                <option>Lácteos</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white">
                <option>Ordenar por</option>
                <option>Precio: Menor a Mayor</option>
                <option>Precio: Mayor a Menor</option>
                <option>Nombre A-Z</option>
              </select>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-[#E5DE29] text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                  {product.category}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-12">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-4">
                  <div><span className="text-2xl font-bold text-[#2F6B3D]">${product.price.toLocaleString('es-CO')}</span><span className="text-sm text-gray-500 ml-1">/cop</span></div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    addToCart(product);
                    toast.success("Producto agregado al carrito", {
                      description: product.name,
                      icon: (
                        <div className="flex items-center gap-0.5">
                          <ShoppingCart className="w-4 h-4" />
                          <CheckCircle className="w-4 h-4" />
                        </div>
                      ),
                      style: {
                        background: '#2ECC71',
                        color: 'white',
                        border: 'none',
                      },
                      duration: 3000,
                    });
                  }}
                  className="mt-4 w-full bg-[#2F6B3D] text-white py-3 rounded-lg hover:bg-[#255230] transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <div className="flex items-center gap-0.5">
                    <ShoppingCart className="w-5 h-5" />
                    <Plus className="w-4 h-4" />
                  </div>
                  Agregar al carrito
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-[#FDF9C9] py-16 mt-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#2F6B3D] mb-2">100%</div>
              <div className="text-gray-700">Productos Frescos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#2F6B3D] mb-2">24/7</div>
              <div className="text-gray-700">Servicio al Cliente</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#2F6B3D] mb-2">Envío</div>
              <div className="text-gray-700">Gratis en pedidos +$50</div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
