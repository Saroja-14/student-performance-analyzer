import './Summary.css';

export default function Summary({ students }) {
  const totalStudents = students.length;

  const averageOfClass = (
    students.reduce((a, b) => a + parseFloat(b.average), 0) / totalStudents
  ).toFixed(1);

  const topper = students.reduce((a, b) =>
    parseFloat(a.average) > parseFloat(b.average) ? a : b
  );

  const weakest = students.reduce((a, b) =>
    parseFloat(a.average) < parseFloat(b.average) ? a : b
  );

  const passed = students.filter((s) => s.grade !== 'F').length;

  const gradeCounts = students.reduce((acc, s) => {
    acc[s.grade] = (acc[s.grade] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="summary">
      <h2 className="summary-title">Class Overview</h2>
      <div className="summary-grid">
        <div className="summary-card blue">
          <p className="card-label">Total Students</p>
          <p className="card-value">{totalStudents}</p>
        </div>
        <div className="summary-card green">
          <p className="card-label">Class Average</p>
          <p className="card-value">{averageOfClass}%</p>
        </div>
        <div className="summary-card gold">
          <p className="card-label">Top Performer</p>
          <p className="card-value">{topper.name.split(' ')[0]}</p>
          <p className="card-sub">{topper.average}% avg</p>
        </div>
        <div className="summary-card red">
          <p className="card-label">Needs Attention</p>
          <p className="card-value">{weakest.name.split(' ')[0]}</p>
          <p className="card-sub">{weakest.average}% avg</p>
        </div>
        <div className="summary-card purple">
          <p className="card-label">Pass Rate</p>
          <p className="card-value">{Math.round((passed / totalStudents) * 100)}%</p>
          <p className="card-sub">{passed} of {totalStudents} passed</p>
        </div>
        <div className="summary-card teal">
          <p className="card-label">Grade Distribution</p>
          <div className="grade-dist">
            {Object.entries(gradeCounts).sort().map(([g, c]) => (
              <span key={g}>{g}: {c}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}