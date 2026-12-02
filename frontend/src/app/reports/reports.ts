import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

import {
  ReportService,
  Report,
  MonthlyReport
} from '../services/report';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports implements OnInit {

  // Daily Report
  report: Report | null = null;

  selectedDate = new Date().toLocaleDateString('en-CA');
  loading = false;

  // Monthly Report
  monthlyReport: MonthlyReport | null = null;

  selectedMonth = `${new Date().getFullYear()}-${String(
    new Date().getMonth() + 1
  ).padStart(2, '0')}`;

  monthlyLoading = false;

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    this.loadReport();
    this.loadMonthlyReport();
  }

  // Load Daily Report
  loadReport() {
    this.loading = true;

    this.reportService.getReport(this.selectedDate).subscribe({
      next: (data) => {
        this.report = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Daily Report loading error:', error);
        this.loading = false;
        alert('Daily Report load nahi ho paayi.');
      }
    });
  }

  // Load Monthly Report
  loadMonthlyReport() {
    this.monthlyLoading = true;

    this.reportService.getMonthlyReport(this.selectedMonth).subscribe({
      next: (data) => {
        this.monthlyReport = data;
        this.monthlyLoading = false;
      },
      error: (error) => {
        console.error('Monthly Report loading error:', error);
        this.monthlyLoading = false;
        alert('Monthly Report load nahi ho paayi.');
      }
    });
  }
}