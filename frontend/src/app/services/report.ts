import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Report {
  date: string;
  totalStudents: number;
  present: number;
  absent: number;
  attendancePercentage: number;
}

export interface StudentMonthlyReport {
  studentId: number;
  rollNumber: string;
  name: string;
  course: string;
  present: number;
  absent: number;
  totalMarked: number;
  attendancePercentage: number;
}

export interface MonthlyReport {
  month: string;
  totalStudents: number;
  totalPresent: number;
  totalAbsent: number;
  overallAttendancePercentage: number;
  students: StudentMonthlyReport[];
}

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private apiUrl = 'http://localhost:8081/api/reports';

  constructor(private http: HttpClient) {}

  // Daily Report
  getReport(date: string): Observable<Report> {
    return this.http.get<Report>(`${this.apiUrl}?date=${date}`);
  }

  // Monthly Report
  getMonthlyReport(month: string): Observable<MonthlyReport> {
    return this.http.get<MonthlyReport>(
      `${this.apiUrl}/monthly?month=${month}`
    );
  }
}