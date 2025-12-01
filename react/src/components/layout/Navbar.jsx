import { useAuth } from "../../hooks/useAuth";

export const Navbar = () => {
  const { auth, logout } = useAuth();

  return (
    <nav className="bg-gradient-to-r from-orange-600 to-red-700 shadow-lg fixed w-full top-0 z-50">
      <div className="px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">🔥</div>
          <div>
            <h1 className="text-xl font-bold text-white">
              Sistema de Alertas Tempranas
            </h1>
            <p className="text-xs text-orange-100">Monitoreo de Incendios</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-white/10 px-3 py-2 rounded-lg">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-white">Sistema Activo</span>
          </div>
          <span className="text-sm text-orange-100">
            {auth.user?.name}
          </span>
          <button
            onClick={logout}
            className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition backdrop-blur-sm"
          >
            Salir
          </button>
        </div>
      </div>
    </nav>
  );
};