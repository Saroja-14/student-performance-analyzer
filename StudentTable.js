import './StudentTable.css';

const SUBJECTS = ['math', 'science', 'english', 'history', 'computer'];

function gradeColor(grade) {
  if (grade === 'A+' || grade === 'A') return 'badge-green';
  if (grade === 'B') return 'badge-blue';
  if (grade === 'C') return 'badge-yellow';
  if (grade === 'D') return 'badge-orange';
  return 'badge-red';
}

export default function StudentTable({ students, onSelect, selected }) {
  return (
    <div className="table-wrapper">
      <h2 className="table-title">Student Marks</h2>
      <p className="table-hint">Click any row to view full report</p>
      <div className="table-scroll">
        <table className="student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              {SUBJECTS.map((s) => (
                <th key={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</th>
              ))}
              <th>Total</th>
              <th>Average</th>
              <th>Highest</th>
              <th>Lowest</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr
                key={student.id}
                onClick={() => onSelect(student)}
                className={selected?.id === student.id ? 'row-selected' : ''}
              >
                <td>{index + 1}</td>
                <td className="name-cell">{student.name}</td>
                {SUBJECTS.map((s) => (
                  <td
                    key={s}
                    className={student[s] < 50 ? 'mark-fail' : ''}
                  >
                    {student[s]}
                  </td>
                ))}
                <td><strong>{student.total}</strong></td>
                <td><strong>{student.average}%</strong></td>
                <td className="mark-high">{student.highest}</td>
                <td className="mark-low">{student.lowest}</td>
                <td>
                  <span className={`grade-badge ${gradeColor(student.grade)}`}>
                    {student.grade}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}