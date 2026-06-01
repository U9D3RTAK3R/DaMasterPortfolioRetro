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
import { useDesktop } from '../../context/DesktopContext';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function SkillsChart() {
  const { darkMode } = useDesktop();
  const labels = skillsData.map(s => s.name);
  const levels = skillsData.map(s => s.level);

  const textColor = darkMode ? '#cdd6f4' : '#1a1a1a';
  const gridColor = darkMode ? 'rgba(49, 50, 68, 0.5)' : 'rgba(180, 160, 140, 0.4)';
  const tickColor = darkMode ? 'rgba(205, 214, 244, 0.5)' : 'rgba(100, 80, 60, 0.5)';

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
        pointBorderColor: darkMode ? '#fff' : '#f5f0e8',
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
          color: tickColor,
          backdropColor: 'transparent',
          font: { size: 10 },
        },
        grid: { color: gridColor },
        angleLines: { color: gridColor },
        pointLabels: {
          color: textColor,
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
