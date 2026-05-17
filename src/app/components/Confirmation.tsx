import { useLocation, Link, useNavigate } from "react-router";
import { CheckCircle, Package, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId, formData } = location.state || {};

  useEffect(() => {
    if (!orderId) {
      navigate("/");
    }
  }, [orderId, navigate]);

  if (!orderId) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-md p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 200,
          }}
          className="inline-flex items-center justify-center w-20 h-20 bg-[#2F6B3D] rounded-full mb-6"
        >
          <CheckCircle className="w-12 h-12 text-white" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold text-gray-900 mb-2"
        >
          ¡Compra Realizada con Éxito!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-600 mb-8"
        >
          Gracias por tu compra. Tu pedido ha sido confirmado y
          está siendo procesado.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#FDF9C9] border border-[#E5DE29] rounded-lg p-6 mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Package className="w-5 h-5 text-[#2F6B3D]" />
            <h2 className="text-lg font-semibold">
              Número de Pedido
            </h2>
          </div>
          <div className="text-3xl font-bold text-[#2F6B3D]">
            #{orderId}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Guarda este número para seguir tu pedido
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-2 gap-6 mb-8"
        >
          <div className="bg-gray-50 rounded-lg p-6 text-left">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#2F6B3D]" />
              Información de Entrega
            </h3>
            <div className="text-sm text-gray-700 space-y-1">
              <p className="font-medium">
                {formData?.firstName} {formData?.lastName}
              </p>
              <p>{formData?.email}</p>
              <p>{formData?.phone}</p>
              <p className="pt-2">{formData?.address}</p>
              <p>
                {formData?.city}, {formData?.postalCode}
              </p>
              <p>{formData?.country}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 text-left">
            <h3 className="font-semibold text-gray-900 mb-3">
              Estado del Pedido
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#2F6B3D] rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <div className="font-medium text-sm">
                    Pedido Confirmado
                  </div>
                  <div className="text-xs text-gray-500">
                    Hoy
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-300 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <div className="font-medium text-sm text-gray-500">
                    En Preparación
                  </div>
                  <div className="text-xs text-gray-500">
                    Próximamente
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-300 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <div className="font-medium text-sm text-gray-500">
                    En Camino
                  </div>
                  <div className="text-xs text-gray-500">
                    Próximamente
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-gray-300 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <div className="font-medium text-sm text-gray-500">
                    Entregado
                  </div>
                  <div className="text-xs text-gray-500">
                    Próximamente
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8"
        >
          <p className="text-sm text-blue-900">
            Hemos enviado un correo de confirmación a{" "}
            <span className="font-semibold">
              {formData?.email}
            </span>{" "}
            con los detalles de tu pedido.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/"
            className="px-8 py-3 bg-[#2F6B3D] text-white rounded-lg hover:bg-[#255230] transition-colors"
          >
            Seguir Comprando
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-center text-sm text-gray-500"
      >
        ¿Necesitas ayuda? Contacta con nuestro servicio al
        cliente en{" "}
        <a
          href="mailto:info@maicito.com"
          className="text-[#2F6B3D] hover:underline"
        >
          info@maicito.com
        </a>
      </motion.div>
    </div>
  );
}