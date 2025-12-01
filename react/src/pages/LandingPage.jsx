import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-5xl font-bold mb-6">Semillero Alertas Tempranas</h1>
        <p className="text-xl mb-8">Sistema de monitoreo y alertas</p>
        <Link 
          to="/login" 
          className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Iniciar Sesión
        </Link>
      </div>
    </div>
  );
}