
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ReportService, Report } from '../services/report';
import { DecimalPipe } from '@angular/common';
@Component({
  imports: [DecimalPipe],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {

  report: Report | null = null;

  today = new Date().toLocaleDateString('en-CA');

  constructor(  private reportService: ReportService,
  private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
     this.reportService.getReport(this.today).subscribe({
    next: (data) => {
      this.report = data;
      this.cdr.detectChanges();
      console.log('Dashboard data:', data);
    },
    error: (error) => {
      console.error('Dashboard loading error:', error);
      this.cdr.detectChanges();
    }
  });
  }
}
