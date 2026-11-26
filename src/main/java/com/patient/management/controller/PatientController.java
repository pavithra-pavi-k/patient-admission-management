
package com.patient.management.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.patient.management.entity.Patient;
import com.patient.management.service.PatientService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "*")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    // Get all patients with search and filters
    @GetMapping
    public ResponseEntity<List<Patient>> getPatients(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String ward,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String doctor) {

        return ResponseEntity.ok(
                patientService.getAllPatients(name, ward, department, doctor));
    }

    // Add a new patient
    @PostMapping
    public ResponseEntity<Patient> addPatient(
            @Valid @RequestBody Patient patient) {

        Patient created = patientService.addPatient(patient);

        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // Get patient by ID
    @GetMapping("/{id}")
    public ResponseEntity<Patient> getPatientById(@PathVariable Long id) {

        return ResponseEntity.ok(patientService.getPatientById(id));
    }

    // Update patient details
    @PutMapping("/{id}")
    public ResponseEntity<Patient> updatePatient(
            @PathVariable Long id,
            @Valid @RequestBody Patient patient) {

        return ResponseEntity.ok(patientService.updatePatient(id, patient));
    }

    // Discharge patient
    @PatchMapping("/{id}/discharge")
    public ResponseEntity<Patient> dischargePatient(@PathVariable Long id) {

        return ResponseEntity.ok(patientService.dischargePatient(id));
    }

    // Delete patient
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePatient(@PathVariable Long id) {

        patientService.deletePatient(id);

        return ResponseEntity.noContent().build();
    }

    // Get total patient count
    @GetMapping("/count")
    public ResponseEntity<Long> getTotalPatientCount() {

        return ResponseEntity.ok(patientService.getTotalPatientCount());
    }

    // Get admitted patient count
    @GetMapping("/count/admitted")
    public ResponseEntity<Long> getAdmittedPatientCount() {

        return ResponseEntity.ok(patientService.getAdmittedPatientCount());
    }

    // Get discharged patient count
    @GetMapping("/count/discharged")
    public ResponseEntity<Long> getDischargedPatientCount() {

        return ResponseEntity.ok(patientService.getDischargedPatientCount());
    }

    // Get all patient statistics
    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Long>> getPatientStatistics() {

        Map<String, Long> statistics = Map.of(
                "totalPatients", patientService.getTotalPatientCount(),
                "admittedPatients", patientService.getAdmittedPatientCount(),
                "dischargedPatients", patientService.getDischargedPatientCount()
        );

        return ResponseEntity.ok(statistics);
    }
}
