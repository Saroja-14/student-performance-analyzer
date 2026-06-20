import { useState } from 'react';
import Summary from './components/Summary';
import StudentTable from './components/StudentTable';
import ReportCard from './components/ReportCard';
import AddStudent from './components/AddStudent';
import './App.css';

const initialStudents = [
  { id: 1, name: 'Aarav Sharma',  math: 88, science: 92, english: 76, history: 85, computer: 95 },
  { id: 2, name: 'Priya Patel',   math: 72, science: 68, english: 85, history: 79, computer: 88 },
  { id: 3, name: 'Rohan Mehta',   math: 55, science: 60, english: 58, history: 62, computer: 70 },
  { id: 4, name: 'Sneha Reddy',   math: 95, science: 97, english: 91, history: 93, computer: 98 },
  { id: 5, name: 'Kiran Kumar',   math: 40, science: 45, english: 38, history: 42, computer: 50 },
  { id: 6, name: 'Divya Nair',    math: 78, science: 74, english: 80, history: 76, computer: 82 },
  { id: 7, name: 'Arjun Singh',   math: 65, science: 70, english: 60, history: 68, computer: 72 },
  { id: 8, name: 'Meera Joshi',   math: 90, science: 85, english: 88, history: 91, computer: 87 },
];

function calculateStats(student) {
  const subjects = ['math', 'science', 'english', 'history', 'computer'];
  const marks = subjects.map((s) => student[s]);
  const total = marks.reduce((a, b) => a + b, 0);
  const average = total / marks.length;
  const highest = Math.max(...marks);
  const lowest = Math.min(...marks);

  let grade;
  if (average >= 90) grade = 'A+';
  else if (average >= 80) grade = 'A';
  else if (average >= 70) grade = 'B';
  else if (average >= 60) grade = 'C';
  else if (average >= 50) grade = 'D';
  else grade = 'F';

  return { ...student, total, average: average.toFixed(1), highest, lowest, grade };
}

export default function App() {
  const [students, setStudents] = useState(initialStudents.map(calculateStats));
  const [selected, setSelected] = useState(null);

  function handleAdd(newStudent) {
    const calculated = calculateStats(newStudent);
    setStudents((prev) => [...prev, calculated]);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎓 Student Performance Analyzer</h1>
        <p>Track, analyze and report student academic performance</p>
      </header>
      <main className="app-main">
        <Summary students={students} />
        <AddStudent onAdd={handleAdd} />
        <StudentTable students={students} onSelect={setSelected} selected={selected} />
        {selected && (
          <ReportCard student={selected} onClose={() => setSelected(null)} />
        )}
      </main>
    </div>
  );
}