import React from 'react';
import DataCard from './DataCard';
import LineChartComponent from './LineChartComponent';
import BarChartComponent from './BarChartComponent';
import PieChartComponent from './PieChartComponent';
import { monthlySalesData, userDistributionData, productPerformanceData } from '../data/simulatedData';

const DashboardLayout = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <DataCard title="Ventas Mensuales">
        <LineChartComponent chartData={monthlySalesData} title="Ventas Mensuales" />
      </DataCard>
      <DataCard title="Distribución de Usuarios">
        <PieChartComponent chartData={userDistributionData} title="Distribución de Usuarios" />
      </DataCard>
      <DataCard title="Rendimiento por Producto">
        <BarChartComponent chartData={productPerformanceData} title="Rendimiento por Producto" />
      </DataCard>
      {/* Se Pueden añadir más DataCard y componentes de gráficos aquí */}
    </div>
  );
};

export default DashboardLayout;