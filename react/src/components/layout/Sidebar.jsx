import { Link, useLocation } from "react-router-dom";
import { menuConfig } from "../../config/menu.config";

const menuIcons = {
  "/inicio": "🏠",
  "/dashboard": "📊",
  "/dispositivos": "📱"
};

export const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-20 w-64 h-full bg-white shadow-lg border-r border-gray-200">
      <div className="p-4">
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Navegación
          </h3>
        </div>
        <nav>
          <ul className="space-y-1">
            {menuConfig.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    location.pathname === item.path
                      ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-50 hover:text-orange-600"
                  }`}
                >
                  <span className="text-lg">{menuIcons[item.path]}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        <div className="mt-8 p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border border-orange-200">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-semibold text-gray-700">Estado del Sistema</span>
          </div>
          <p className="text-xs text-gray-600">Todos los sensores operativos</p>
        </div>
      </div>
    </aside>
  );
};