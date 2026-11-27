
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService, Student } from '../services/student';
import { AttendanceService, Attendance as AttendanceRecord } from '../services/attendance';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './attendance.html',
  styleUrl: './attendance.css'
})
export class Attendance implements OnInit {

  students: Student[] = [];
  attendanceRecords: AttendanceRecord[] = [];

  selectedDate = new Date().toLocaleDateString('en-CA');
  attendanceStatus: { [key: number]: string } = {};

  constructor(
    private studentService: StudentService,
    private attendanceService: AttendanceService
  ) {}

  ngOnInit() {
    this.loadStudents();
    this.loadAttendance();
  }

  loadStudents() {
    this.studentService.getStudents().subscribe({
      next: (data) => {
        this.students = data;
      },
      error: (error) => {
        console.error('Students loading error:', error);
        alert('Students load nahi ho paaye.');
      }
    });
  }

  loadAttendance() {
    this.attendanceService.getAttendance().subscribe({
      next: (data) => {
        this.attendanceRecords = data;

        data.forEach(record => {
          if (record.attendanceDate === this.selectedDate) {
            this.attendanceStatus[record.studentId] = record.status;
          }
        });
      },
      error: (error) => {
        console.error('Attendance loading error:', error);
      }
    });
  }

  markAttendance(studentId: number, status: string) {
    this.attendanceStatus[studentId] = status;
  }

  saveAttendance() {
    const selectedStudents = this.students.filter(
      student => student.id !== undefined &&
      this.attendanceStatus[student.id] !== undefined
    );

    if (selectedStudents.length === 0) {
      alert('Please mark attendance first.');
      return;
    }

    let completed = 0;

    selectedStudents.forEach(student => {
      const record: AttendanceRecord = {
        studentId: student.id!,
        attendanceDate: this.selectedDate,
        status: this.attendanceStatus[student.id!]
      };

      this.attendanceService.saveAttendance(record).subscribe({
        next: () => {
          completed++;

          if (completed === selectedStudents.length) {
            alert('Attendance saved successfully!');
            this.loadAttendance();
          }
        },
        error: (error) => {
          console.error('Attendance save error:', error);
          alert('Attendance save nahi hui.');
        }
      });
    });
  }
}

