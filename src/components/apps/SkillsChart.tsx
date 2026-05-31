import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';
import { skillsData } from '../../data/skills';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function SkillsChart() {
  const labels = skillsData.map(s => s.name);
  const levels = skillsData.map(s => s.level);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Proficiency',
        data: levels,
        backgroundColor: 'rgba(137, 180, 250, 0.15)',
        borderColor: 'rgba(137, 180, 250, 0.8)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(137, 180, 250, 0.8)',
        pointBorderColor: '#fff',
        pointBorderWidth: 1,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20,
          color: 'rgba(205, 214, 244, 0.5)',
          backdropColor: 'transparent',
          font: { size: 10 },
        },
        grid: { color: 'rgba(49, 50, 68, 0.5)' },
        angleLines: { color: 'rgba(49, 50, 68, 0.5)' },
        pointLabels: {
          color: '#cdd6f4',
          font: { size: 11 },
        },
      },
    },
    plugins: {
      legend: { display: false },
    },
    maintainAspectRatio: true,
  };

  const categories = [...new Set(skillsData.map(s => s.category))];

  return (
    <div className="skills-container">
      <div className="chart-container">
        <Radar data={chartData} options={options} />
      </div>

      <table className="skills-table">
        <thead>
          <tr>
            <th>Skill</th>
            <th>Category</th>
            <th>Level</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(cat => (
            skillsData
              .filter(s => s.category === cat)
              .map(skill => (
                <tr key={skill.name}>
                  <td>{skill.name}</td>
                  <td>{skill.category}</td>
                  <td>
                    <div className="skills-bar">
                      <div className="skills-bar-fill" style={{ width: `${skill.level}%` }} />
                    </div>
                  </td>
                </tr>
              ))
          ))}
        </tbody>
      </table>
    </div>
  );
}
