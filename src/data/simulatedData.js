export const monthlySalesData = {
    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Ventas Mensuales',
        data: [65, 59, 80, 81, 56, 75],
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
    ],
  };
  
  export const userDistributionData = {
    labels: ['Norte', 'Sur', 'Este', 'Oeste'],
    datasets: [
      {
        label: 'Distribución de Usuarios',
        data: [40, 25, 20, 15],
        backgroundColor: [
          'rgb(255, 99, 132)',
          'rgb(54, 162, 235)',
          'rgb(255, 205, 86)',
          'rgb(144, 238, 144)',
        ],
        hoverOffset: 4,
      },
    ],
  };
  
  export const productPerformanceData = {
    labels: ['Producto A', 'Producto B', 'Producto C', 'Producto D'],
    datasets: [
      {
        label: 'Rendimiento por Producto',
        data: [88, 72, 95, 60],
        backgroundColor: 'rgba(153, 102, 255, 0.8)',
      },
    ],
  };