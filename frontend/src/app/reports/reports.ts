
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { ReportService, Report } from '../services/report';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [FormsModule, DecimalPipe],
  templateUrl: './reports.html',
  styleUrl: './reports.css'
})
export class Reports implements OnInit {

  report: Report | null = null;

  selectedDate = new Date().toLocaleDateString('en-CA');
  loading = false;

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    this.loadReport();
  }

  loadReport() {
    this.loading = true;

    this.reportService.getReport(this.selectedDate).subscribe({
      next: (data) => {
        this.report = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Report loading error:', error);
        this.loading = false;
        alert('Report load nahi ho paayi. Backend check karo.');
      }
    });
  }
}
