export default function HomePage() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-6 rounded-lg">
        <h1 className="text-3xl font-bold mb-2">Sistema de Alertas Tempranas</h1>
        <p className="text-orange-100">Monitoreo en tiempo real para prevención de incendios</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Sensores Activos</p>
              <p className="text-2xl font-bold text-green-600">8</p>
            </div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Temperatura Promedio</p>
              <p className="text-2xl font-bold text-blue-600">24°C</p>
            </div>
            <div className="text-blue-500">🌡️</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Alertas Pendientes</p>
              <p className="text-2xl font-bold text-yellow-600">2</p>
            </div>
            <div className="text-yellow-500">⚠️</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Riesgo de Incendio</p>
              <p className="text-2xl font-bold text-red-600">Bajo</p>
            </div>
            <div className="text-red-500">🔥</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Estado de Sensores</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded">
              <span className="text-sm font-medium">Sensor Temperatura - Zona A</span>
              <span className="text-green-600 text-sm">Normal</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded">
              <span className="text-sm font-medium">Sensor Humo - Zona B</span>
              <span className="text-green-600 text-sm">Normal</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded">
              <span className="text-sm font-medium">Sensor Humedad - Zona C</span>
              <span className="text-yellow-600 text-sm">Atención</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Últimas Lecturas</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Temperatura máxima</span>
              <span className="text-sm font-medium">28°C</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Humedad relativa</span>
              <span className="text-sm font-medium">65%</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-600">Calidad del aire</span>
              <span className="text-sm font-medium">Buena</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">Última actualización</span>
              <span className="text-sm font-medium">Hace 2 min</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}