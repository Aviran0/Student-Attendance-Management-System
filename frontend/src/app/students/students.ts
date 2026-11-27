
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService, Student } from '../services/student';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students implements OnInit {

  students: Student[] = [];

  showForm = false;
  isSaving = false;
  editingId: number | null = null;
  searchTerm = '';

  studentForm: Student = this.emptyStudent();

  constructor( private studentService: StudentService,
  private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    
  this.studentService.getStudents().subscribe({
    next: (data) => {
      this.students = data;
      this.cdr.detectChanges();
    },
    error: (error) => {
      console.error('Error loading students:', error);
      alert('Students load nahi ho paaye. Backend check karo.');
      this.cdr.detectChanges();
    }
  });
  }

  emptyStudent(): Student {
    return {
      name: '',
      email: '',
      course: '',
      rollNumber: ''
    };
  }

  openForm() {
    this.studentForm = this.emptyStudent();
    this.editingId = null;
    this.showForm = true;
  }

  saveStudent() {

  if (this.isSaving) return;

  if (
    !this.studentForm.name.trim() ||
    !this.studentForm.email.trim() ||
    !this.studentForm.rollNumber.trim() ||
    !this.studentForm.course
  ) {
    alert('Please fill all student details');
    return;
  }

  this.isSaving = true;

  if (this.editingId !== null) {
    this.studentService.updateStudent(
      this.editingId,
      this.studentForm
    ).subscribe({
      next: () => {
        this.isSaving = false;
        this.cdr.detectChanges();
        this.loadStudents();
        this.cancelForm();
      },
      error: (error) => {
        this.isSaving = false;
        console.error('Update error:', error);
        alert('Student update nahi hua.');
      }
    });

  } else {
    this.studentService.addStudent(this.studentForm).subscribe({
      next: () => {
        this.isSaving = false;
        this.loadStudents();
        this.cancelForm();
      },
      error: (error) => {
        this.isSaving = false;
        this.cdr.detectChanges();
        console.error('Add error:', error);
        alert('Student add nahi hua.');
      }
    });
  }


  }

  editStudent(student: Student) {
    if (student.id === undefined) return;

    this.studentForm = { ...student };
    this.editingId = student.id;
    this.showForm = true;
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.loadStudents();
        },
        error: (error) => {
          console.error('Delete error:', error);
          alert('Student delete nahi hua.');
        }
      });
    }
  }

  cancelForm() {
    this.showForm = false;
    this.editingId = null;
    this.studentForm = this.emptyStudent();
  }

  get filteredStudents(): Student[] {
    const search = this.searchTerm.toLowerCase();

    return this.students.filter(student =>
      student.name.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.rollNumber.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }
}
