import './ReportCard.css';

const SUBJECTS = ['math', 'science', 'english', 'history', 'computer'];

function gradeMessage(grade) {
  switch (grade) {
    case 'A+': return '🏆 Outstanding performance!';
    case 'A':  return '🌟 Excellent work!';
    case 'B':  return '👍 Good performance!';
    case 'C':  return '📚 Average — keep pushing!';
    case 'D':  return '⚠️ Below average — needs improvement.';
    default:   return '❌ Failed — immediate attention required.';
  }
}

export default function ReportCard({ student, onClose }) {
  return (
    <div className="report-card">
      <div className="report-header">
        <div>
          <h2 className="report-name">{student.name}</h2>
          <p className="report-sub">Individual Performance Report</p>
        </div>
        <button className="report-close" onClick={onClose}>✕ Close</button>
      </div>

      <div className="report-stats">
        <div className="stat-box">
          <p className="stat-label">Total Marks</p>
          <p className="stat-value">{student.total} / {100 * SUBJECTS.length}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Average</p>
          <p className="stat-value">{student.average}%</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Highest</p>
          <p className="stat-value green">{student.highest}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Lowest</p>
          <p className="stat-value red">{student.lowest}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Grade</p>
          <p className="stat-value">{student.grade}</p>
        </div>
      </div>

      <p className="grade-message">{gradeMessage(student.grade)}</p>

      <h3 className="subject-title">Subject-wise Breakdown</h3>
      <div className="subject-bars">
        {SUBJECTS.map((sub) => {
          const mark = student[sub];
          const color =
            mark >= 80 ? '#38a169' :
            mark >= 60 ? '#0057ff' :
            mark >= 50 ? '#d69e2e' : '#e53e3e';

          return (
            <div key={sub} className="subject-row">
              <span className="subject-name">
                {sub.charAt(0).toUpperCase() + sub.slice(1)}
              </span>
              <div className="bar-bg">
                <div
                  className="bar-fill"
                  style={{ width: `${mark}%`, background: color }}
                />
              </div>
              <span className="subject-mark">{mark}/100</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}