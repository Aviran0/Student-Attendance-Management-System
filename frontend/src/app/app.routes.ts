
import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Students } from './students/students';
import { Attendance } from './attendance/attendance';
import { Reports } from './reports/reports';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'students', component: Students },
  { path: 'attendance', component: Attendance },
  { path: 'reports', component: Reports },
  { path: '**', redirectTo: '' }
];
