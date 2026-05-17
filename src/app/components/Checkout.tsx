import { useState } from "react";
import { useNavigate } from "react-router";
import { useCart } from "./CartContext";
import { Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: string;
}

export function Checkout() {
  const navigate = useNavigate();
  const { items, total } = useCart();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    paymentMethod: "card",
  });

  if (items.length === 0) {
    navigate("/");
    return null;
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate("/payment", { state: { formData } });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const steps = [
    { number: 1, title: "Datos Personales" },
    { number: 2, title: "Dirección de Entrega" },
    { number: 3, title: "Método de Pago" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-gray-900 mb-8"
      >
        Finalizar Compra
      </motion.h1>

      <div className="mb-12">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                    currentStep >= step.number
                      ? "bg-[#2F6B3D] border-[#2F6B3D] text-white"
                      : "bg-white border-gray-300 text-gray-400"
                  }`}
                >
                  {currentStep > step.number ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <span className="font-semibold">{step.number}</span>
                  )}
                </div>
                <span
                  className={`mt-2 text-xs sm:text-sm text-center ${
                    currentStep >= step.number
                      ? "text-gray-900 font-medium"
                      : "text-gray-500"
                  }`}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-2 transition-all ${
                    currentStep > step.number ? "bg-[#2F6B3D]" : "bg-gray-300"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-6">
                    Datos Personales
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2">Nombre</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                        placeholder="Juan"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Apellido</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                        placeholder="Pérez"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">
                        Correo Electrónico
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                        placeholder="juan@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Teléfono</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                        placeholder="+1 234 567 890"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-6">
                    Dirección de Entrega
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm mb-2">Dirección</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                        placeholder="Calle Principal 123"
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm mb-2">Ciudad</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                          placeholder="Madrid"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-2">
                          Código Postal
                        </label>
                        <input
                          type="text"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                          placeholder="28001"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm mb-2">País</label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E5DE29] bg-white"
                        placeholder="España"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-6">
                    Método de Pago
                  </h2>
                  <div className="space-y-4">
                    <div
                      onClick={() =>
                        setFormData({ ...formData, paymentMethod: "card" })
                      }
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.paymentMethod === "card"
                          ? "border-[#2F6B3D] bg-[#FDF9C9]"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            formData.paymentMethod === "card"
                              ? "border-[#2F6B3D]"
                              : "border-gray-400"
                          }`}
                        >
                          {formData.paymentMethod === "card" && (
                            <div className="w-3 h-3 rounded-full bg-[#2F6B3D]" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold">Tarjeta de Crédito/Débito</div>
                          <div className="text-sm text-gray-500">
                            Visa, Mastercard, American Express
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      onClick={() =>
                        setFormData({ ...formData, paymentMethod: "paypal" })
                      }
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.paymentMethod === "paypal"
                          ? "border-[#2F6B3D] bg-[#FDF9C9]"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            formData.paymentMethod === "paypal"
                              ? "border-[#2F6B3D]"
                              : "border-gray-400"
                          }`}
                        >
                          {formData.paymentMethod === "paypal" && (
                            <div className="w-3 h-3 rounded-full bg-[#2F6B3D]" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold">PayPal</div>
                          <div className="text-sm text-gray-500">
                            Pago seguro con PayPal
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      onClick={() =>
                        setFormData({ ...formData, paymentMethod: "cash" })
                      }
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.paymentMethod === "cash"
                          ? "border-[#2F6B3D] bg-[#FDF9C9]"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            formData.paymentMethod === "cash"
                              ? "border-[#2F6B3D]"
                              : "border-gray-400"
                          }`}
                        >
                          {formData.paymentMethod === "cash" && (
                            <div className="w-3 h-3 rounded-full bg-[#2F6B3D]" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold">Efectivo</div>
                          <div className="text-sm text-gray-500">
                            Pago contra entrega
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-4 mt-8">
              {currentStep > 1 && (
                <button
                  onClick={handleBack}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Anterior
                </button>
              )}
              <button
                onClick={handleNext}
                className="flex-1 px-6 py-3 bg-[#2F6B3D] text-white rounded-lg hover:bg-[#255230] transition-colors"
              >
                {currentStep === 3 ? "Continuar al Pago" : "Siguiente"}
              </button>
            </div>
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
                      {item.quantity} x ${item.price.toLocaleString('es-CO')}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-gray-900">
                    ${(item.price * item.quantity).toLocaleString('es-CO')}
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${total.toLocaleString('es-CO')}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Envío</span>
                <span>{total >= 200000 ? "Gratis" : "$19,900"}</span>
              </div>
              <div className="border-t border-gray-200 pt-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold text-[#2F6B3D]">
                    ${(total + (total >= 200000 ? 0 : 19900)).toLocaleString('es-CO')}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
