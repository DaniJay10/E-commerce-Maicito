import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useCart } from "./CartContext";
import {
  CreditCard,
  Lock,
  Receipt,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { items, total, clearCart } = useCart();
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessModal, setShowSuccessModal] =
    useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  const formData = location.state?.formData;

  if (!formData) {
    navigate("/");
    return null;
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    let value = e.target.value;

    if (e.target.name === "cardNumber") {
      value = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim();
      if (value.length > 19) value = value.slice(0, 19);
    }

    if (e.target.name === "expiryDate") {
      value = value.replace(/\D/g, "");
      if (value.length >= 2) {
        value = value.slice(0, 2) + "/" + value.slice(2, 4);
      }
      if (value.length > 5) value = value.slice(0, 5);
    }

    if (e.target.name === "cvv") {
      value = value.replace(/\D/g, "").slice(0, 3);
    }

    setCardData({
      ...cardData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const newOrderId = Math.floor(
      100000 + Math.random() * 900000,
    );
    setOrderId(newOrderId);
    clearCart();
    setIsProcessing(false);
    setShowSuccessModal(true);
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    navigate("/confirmation", { state: { orderId, formData } });
  };

  const finalTotal = total + (total >= 200000 ? 0 : 19900);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-gray-900 mb-8"
      >
        Información de Pago
      </motion.h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Lock className="w-5 h-5 text-[#2F6B3D]" />
              <span className="text-sm text-gray-600">
                Pago seguro y encriptado
              </span>
            </div>

            {formData.paymentMethod === "card" ? (
              <form onSubmit={handleSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2">
                      Número de Tarjeta
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="cardNumber"
                        value={cardData.cardNumber}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                        placeholder="1234 5678 9012 3456"
                        required
                      />
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm mb-2">
                      Nombre en la Tarjeta
                    </label>
                    <input
                      type="text"
                      name="cardName"
                      value={cardData.cardName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                      placeholder="JUAN PÉREZ"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2">
                        Fecha de Expiración
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={cardData.expiryDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                        placeholder="MM/AA"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={cardData.cvv}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                        placeholder="123"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-[#FDF9C9] border border-[#E5DE29] rounded-lg p-4 mt-6">
                  <h3 className="font-semibold mb-2">
                    Datos de Entrega
                  </h3>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p>
                      {formData.firstName} {formData.lastName}
                    </p>
                    <p>{formData.email}</p>
                    <p>{formData.phone}</p>
                    <p>{formData.address}</p>
                    <p>
                      {formData.city}, {formData.postalCode}
                    </p>
                    <p>{formData.country}</p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full mt-6 bg-[#2F6B3D] text-white py-4 rounded-lg hover:bg-[#255230] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    "Procesando pago..."
                  ) : (
                    <>
                      <Receipt className="w-5 h-5" />
                      <span>Confirmar compra</span>
                      <CheckCircle className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div>
                <div className="bg-[#FDF9C9] border border-[#E5DE29] rounded-lg p-6 mb-6">
                  <h3 className="font-semibold text-lg mb-2">
                    {formData.paymentMethod === "paypal"
                      ? "Pago con PayPal"
                      : "Pago en Efectivo"}
                  </h3>
                  <p className="text-sm text-gray-700">
                    {formData.paymentMethod === "paypal"
                      ? "Serás redirigido a PayPal para completar tu pago de forma segura."
                      : "Podrás pagar en efectivo cuando recibas tu pedido. Asegúrate de tener el monto exacto."}
                  </p>
                </div>

                <div className="bg-[#FDF9C9] border border-[#E5DE29] rounded-lg p-4 mb-6">
                  <h3 className="font-semibold mb-2">
                    Datos de Entrega
                  </h3>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p>
                      {formData.firstName} {formData.lastName}
                    </p>
                    <p>{formData.email}</p>
                    <p>{formData.phone}</p>
                    <p>{formData.address}</p>
                    <p>
                      {formData.city}, {formData.postalCode}
                    </p>
                    <p>{formData.country}</p>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  className="w-full bg-[#2F6B3D] text-white py-4 rounded-lg hover:bg-[#255230] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    "Procesando..."
                  ) : formData.paymentMethod === "paypal" ? (
                    "Continuar a PayPal"
                  ) : (
                    <>
                      <Receipt className="w-5 h-5" />
                      <span>Confirmar compra</span>
                      <CheckCircle className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </div>

        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-md p-6 sticky top-24"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Resumen del Pedido
            </h2>
            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {item.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {item.quantity} x $
                      {item.price.toLocaleString("es-CO")}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-gray-900">
                    $
                    {(
                      item.price * item.quantity
                    ).toLocaleString("es-CO")}
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${total.toLocaleString("es-CO")}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Envío</span>
                <span>
                  {total >= 200000 ? "Gratis" : "$19,900"}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-[#2F6B3D]">
                    ${finalTotal.toLocaleString("es-CO")}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showSuccessModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50"
              onClick={handleCloseModal}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      delay: 0.2,
                      type: "spring",
                      stiffness: 200,
                    }}
                    className="inline-flex items-center justify-center w-20 h-20 bg-[#2ECC71] rounded-full mb-6"
                  >
                    <div className="flex items-center gap-1">
                      <Receipt className="w-8 h-8 text-white" />
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl font-bold text-gray-900 mb-2"
                  >
                    ¡Compra realizada con éxito!
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-600 mb-6"
                  >
                    Tu pedido ha sido confirmado y está siendo
                    procesado
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="bg-[#FDF9C9] border border-[#E5DE29] rounded-lg p-4 mb-6"
                  >
                    <p className="text-sm text-gray-600 mb-1">
                      Número de pedido
                    </p>
                    <p className="text-2xl font-bold text-[#2F6B3D]">
                      #{orderId}
                    </p>
                  </motion.div>

                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCloseModal}
                    className="w-full bg-[#2ECC71] text-white py-4 rounded-lg hover:bg-[#27AE60] transition-colors font-medium shadow-md"
                  >
                    Continuar
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}