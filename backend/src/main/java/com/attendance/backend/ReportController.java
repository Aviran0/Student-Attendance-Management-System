
package com.attendance.backend;

import com.attendance.backend.repository.AttendanceRepository;
import com.attendance.backend.repository.StudentRepository;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.Map;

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
}
