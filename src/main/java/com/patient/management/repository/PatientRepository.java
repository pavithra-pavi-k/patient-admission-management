
package com.patient.management.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.patient.management.entity.Patient;

public interface PatientRepository extends JpaRepository<Patient, Long> {

    // Search and filter patients simultaneously
    @Query("SELECT p FROM Patient p WHERE " +
           "(:name IS NULL OR LOWER(p.name) LIKE LOWER(CONCAT('%', :name, '%'))) AND " +
           "(:ward IS NULL OR p.ward = :ward) AND " +
           "(:department IS NULL OR p.department = :department) AND " +
           "(:doctor IS NULL OR p.doctor = :doctor)")
    List<Patient> searchAndFilterPatients(
            @Param("name") String name,
            @Param("ward") String ward,
            @Param("department") String department,
            @Param("doctor") String doctor);

    // Count patients by status
    long countByStatus(String status);
}
