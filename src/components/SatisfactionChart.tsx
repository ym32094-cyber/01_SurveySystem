import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'

import { Pie } from 'react-chartjs-2'

// Chart.js の機能を登録
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
)

type SatisfactionChartProps = {
  satisfied: number
  neutral: number
  dissatisfied: number
}

function SatisfactionChart({
  satisfied,
  neutral,
  dissatisfied,
}: SatisfactionChartProps) {

  const data = {
    labels: ['満足', '普通', '不満'],
    datasets: [
      {
        data: [
          satisfied,
          neutral,
          dissatisfied,
        ],
        backgroundColor: [
          '#36A2EB',
          '#FFCE56',
          '#FF6384',
        ],
      },
    ],
  }

  return (
  <div style={{ width: '320px', margin: '0 auto' }}>
    <Pie
      data={data}
      options={{
        maintainAspectRatio: true,
        aspectRatio: 1,
      }}
    />
  </div>
)
}

export default SatisfactionChart