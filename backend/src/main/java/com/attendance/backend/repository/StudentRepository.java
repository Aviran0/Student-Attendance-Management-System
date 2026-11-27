
package com.attendance.backend.repository;

import com.attendance.backend.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {

}
