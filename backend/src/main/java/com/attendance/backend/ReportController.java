package com.attendance.backend;

import com.attendance.backend.repository.AttendanceRepository;
import com.attendance.backend.repository.StudentRepository;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.*;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:4200")
public class ReportController {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;

    public ReportController(
        AttendanceRepository attendanceRepository,
        StudentRepository studentRepository
    ) {
        this.attendanceRepository = attendanceRepository;
        this.studentRepository = studentRepository;
    }

    // DAILY REPORT
    @GetMapping
    public Map<String, Object> getReport(
        @RequestParam LocalDate date
    ) {
        long totalStudents = studentRepository.count();

        long present = attendanceRepository.countByDateAndStatus(
            date, "Present"
        );

        long absent = attendanceRepository.countByDateAndStatus(
            date, "Absent"
        );

        double percentage = totalStudents == 0
            ? 0
            : (present * 100.0) / totalStudents;

        return Map.of(
            "date", date,
            "totalStudents", totalStudents,
            "present", present,
            "absent", absent,
            "attendancePercentage", percentage
        );
    }

    // MONTHLY REPORT
    @GetMapping("/monthly")
    public Map<String, Object> getMonthlyReport(
        @RequestParam String month
    ) {

        YearMonth yearMonth = YearMonth.parse(month);

        LocalDate startDate = yearMonth.atDay(1);
        LocalDate endDate = yearMonth.atEndOfMonth();

        List<Student> students = studentRepository.findAll();

        List<Attendance> records =
            attendanceRepository.findByAttendanceDateBetween(
                startDate, endDate
            );

        List<Map<String, Object>> studentReports = new ArrayList<>();

        long totalPresent = 0;
        long totalAbsent = 0;

        for (Student student : students) {

            long present = records.stream()
                .filter(a -> Objects.equals(
                    a.getStudentId(), student.getId()
                ))
                .filter(a -> "Present".equalsIgnoreCase(a.getStatus()))
                .count();

            long absent = records.stream()
                .filter(a -> Objects.equals(
                    a.getStudentId(), student.getId()
                ))
                .filter(a -> "Absent".equalsIgnoreCase(a.getStatus()))
                .count();

            long totalMarked = present + absent;

            double percentage = totalMarked == 0
                ? 0
                : (present * 100.0) / totalMarked;

            totalPresent += present;
            totalAbsent += absent;

            Map<String, Object> row = new LinkedHashMap<>();

            row.put("studentId", student.getId());
            row.put("rollNumber", student.getRollNumber());
            row.put("name", student.getName());
            row.put("course", student.getCourse());
            row.put("present", present);
            row.put("absent", absent);
            row.put("totalMarked", totalMarked);
            row.put("attendancePercentage", percentage);

            studentReports.add(row);
        }

        long totalMarked = totalPresent + totalAbsent;

        double overallPercentage = totalMarked == 0
            ? 0
            : (totalPresent * 100.0) / totalMarked;

        return Map.of(
            "month", month,
            "totalStudents", students.size(),
            "totalPresent", totalPresent,
            "totalAbsent", totalAbsent,
            "overallAttendancePercentage", overallPercentage,
            "students", studentReports
        );
    }
}