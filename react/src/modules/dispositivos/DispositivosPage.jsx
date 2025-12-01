export default function DispositivosPage() {
  const dispositivos = [
    { id: 1, nombre: "Sensor Temperatura 01", estado: "Activo", ubicacion: "Sala A" },
    { id: 2, nombre: "Sensor Humedad 01", estado: "Activo", ubicacion: "Sala B" },
    { id: 3, nombre: "Sensor Presión 01", estado: "Inactivo", ubicacion: "Sala C" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dispositivos</h1>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ubicación</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {dispositivos.map((dispositivo) => (
              <tr key={dispositivo.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {dispositivo.nombre}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    dispositivo.estado === 'Activo' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {dispositivo.estado}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {dispositivo.ubicacion}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}