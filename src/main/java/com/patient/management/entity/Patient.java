
package com.patient.management.entity;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Pattern;

@Entity
@Table(name = "patients")
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Name is required")
    @Pattern(regexp = "^[A-Za-z ]+$",
             message = "Name must contain letters only")
    @Column(nullable = false, length = 100)
    private String name;

    @NotNull(message = "Age is required")
    @Min(value = 0, message = "Age must be at least 0")
    @Max(value = 120, message = "Age cannot exceed 120")
    @Column(nullable = false)
    private Integer age;

    @NotBlank(message = "Gender is required")
    @Pattern(regexp = "^(Male|Female|Other)$",
             message = "Gender must be Male, Female, or Other")
    @Column(nullable = false, length = 10)
    private String gender;

    @NotBlank(message = "Ward is required")
    @Pattern(regexp = "^(General|ICU|Emergency|Pediatrics)$",
             message = "Invalid ward")
    @Column(nullable = false, length = 30)
    private String ward;

    @NotBlank(message = "Department is required")
    @Pattern(regexp = "^(Cardiology|Neurology|Orthopedics|Pediatrics|General Medicine)$",
             message = "Invalid department")
    @Column(nullable = false, length = 50)
    private String department;

    @NotBlank(message = "Doctor is required")
    @Pattern(regexp = "^(Dr\\. Sharma|Dr\\. Patel|Dr\\. Kumar|Dr\\. Reddy)$",
             message = "Invalid doctor")
    @Column(nullable = false, length = 50)
    private String doctor;

    @NotNull(message = "Admission date is required")
    @PastOrPresent(message = "Admission date cannot be in the future")
    @Column(name = "admission_date", nullable = false)
    private LocalDate admissionDate;

    @NotBlank(message = "Status is required")
    @Pattern(regexp = "^(Admitted|Discharged)$",
             message = "Status must be Admitted or Discharged")
    @Column(nullable = false, length = 20)
    private String status = "Admitted";

    public Patient() {
    }

    // Normalize text before saving or updating
    @PrePersist
    @PreUpdate
    public void normalizeData() {

        if (name != null) {
            name = name.trim().replaceAll("\\s+", " ");
        }

        if (gender != null) {
            gender = gender.trim();
        }

        if (ward != null) {
            ward = ward.trim();
        }

        if (department != null) {
            department = department.trim();
        }

        if (doctor != null) {
            doctor = doctor.trim();
        }

        if (status == null || status.isBlank()) {
            status = "Admitted";
        } else {
            status = status.trim();
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getWard() {
        return ward;
    }

    public void setWard(String ward) {
        this.ward = ward;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getDoctor() {
        return doctor;
    }

    public void setDoctor(String doctor) {
        this.doctor = doctor;
    }

    public LocalDate getAdmissionDate() {
        return admissionDate;
    }

    public void setAdmissionDate(LocalDate admissionDate) {
        this.admissionDate = admissionDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
