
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

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private apiUrl = 'http://localhost:8081/api/reports';

  constructor(private http: HttpClient) {}

  getReport(date: string): Observable<Report> {
    return this.http.get<Report>(`${this.apiUrl}?date=${date}`);
  }
}
