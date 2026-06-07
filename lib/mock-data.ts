export const COURSES = [
  { id: 'c1', name: 'Data Structures', code: 'CS201', instructor: 'Dr. Rao', schedule: 'Mon/Wed 10:00' },
  { id: 'c2', name: 'Operating Systems', code: 'CS305', instructor: 'Dr. Mehta', schedule: 'Tue/Thu 13:00' },
  { id: 'c3', name: 'Machine Learning', code: 'CS412', instructor: 'Dr. Iyer', schedule: 'Fri 09:00' },
]

const NAMES = [
  'Aarav Sharma', 'Diya Patel', 'Vivaan Gupta', 'Ananya Reddy', 'Aditya Nair',
  'Isha Menon', 'Kabir Singh', 'Saanvi Joshi', 'Reyansh Rao', 'Myra Kapoor',
  'Arjun Verma', 'Aadhya Iyer', 'Vihaan Das', 'Anika Bose', 'Krish Malhotra',
  'Navya Pillai', 'Ishaan Khanna', 'Riya Chawla', 'Atharv Sinha', 'Pari Desai',
  'Shaurya Bhat', 'Kiara Saxena', 'Dhruv Agarwal', 'Tara Mishra',
]

export type Status = 'present' | 'late' | 'absent'

export type Student = {
  id: string
  name: string
  rollNo: string
  status: Status
  timestamp: string | null
  confidence: number | null
}

function randomStatus(i: number): Status {
  if (i % 9 === 0) return 'absent'
  if (i % 5 === 0) return 'late'
  return 'present'
}

export const STUDENTS: Student[] = NAMES.map((name, i) => {
  const status = randomStatus(i)
  const hour = 9
  const min = status === 'late' ? 12 + (i % 20) : i % 9
  return {
    id: `s${i + 1}`,
    name,
    rollNo: `CS21${String(i + 1).padStart(3, '0')}`,
    status,
    timestamp:
      status === 'absent'
        ? null
        : `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')} AM`,
    confidence: status === 'absent' ? null : 90 + Math.round(Math.random() * 9.8 * 10) / 10,
  }
})

export const WEEKLY_DATA = [
  { day: 'Mon', present: 38, late: 4, absent: 2 },
  { day: 'Tue', present: 41, late: 2, absent: 1 },
  { day: 'Wed', present: 35, late: 6, absent: 3 },
  { day: 'Thu', present: 40, late: 3, absent: 1 },
  { day: 'Fri', present: 33, late: 5, absent: 6 },
]

export const COURSE_ATTENDANCE = [
  { name: 'Data Structures', value: 94 },
  { name: 'Operating Systems', value: 88 },
  { name: 'Machine Learning', value: 91 },
]

export const SESSIONS = [
  { id: 'se1', course: 'Data Structures', date: '2026-06-05', startTime: '10:00 AM', endTime: '11:30 AM', totalStudents: 44, presentCount: 41 },
  { id: 'se2', course: 'Operating Systems', date: '2026-06-04', startTime: '01:00 PM', endTime: '02:30 PM', totalStudents: 44, presentCount: 38 },
  { id: 'se3', course: 'Machine Learning', date: '2026-06-03', startTime: '09:00 AM', endTime: '10:30 AM', totalStudents: 44, presentCount: 40 },
  { id: 'se4', course: 'Data Structures', date: '2026-06-01', startTime: '10:00 AM', endTime: '11:30 AM', totalStudents: 44, presentCount: 36 },
  { id: 'se5', course: 'Operating Systems', date: '2026-05-29', startTime: '01:00 PM', endTime: '02:30 PM', totalStudents: 44, presentCount: 42 },
]

// 7 weeks x 5 days heatmap intensity 0..4
export const HEATMAP: number[][] = Array.from({ length: 7 }, (_, w) =>
  Array.from({ length: 5 }, (_, d) => (w * 3 + d * 2) % 5),
)
