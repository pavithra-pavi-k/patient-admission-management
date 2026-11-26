
package com.patient.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.patient.management.entity.Patient;
import com.patient.management.exception.PatientNotFoundException;
import com.patient.management.repository.PatientRepository;

@Service
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    // 1. Get all patients with combined search and filters
    public List<Patient> getAllPatients(
            String name, String ward, String department, String doctor) {

        return patientRepository.searchAndFilterPatients(
                name == null || name.isBlank() ? null : name.trim(),
                ward == null || ward.isBlank() ? null : ward.trim(),
                department == null || department.isBlank() ? null : department.trim(),
                doctor == null || doctor.isBlank() ? null : doctor.trim()
        );
    }

    // 2. Add a new patient
    public Patient addPatient(Patient patient) {

        patient.setId(null);

        if (patient.getStatus() == null || patient.getStatus().isBlank()) {
            patient.setStatus("Admitted");
        }

        return patientRepository.save(patient);
    }

    // 3. Get patient by ID
    public Patient getPatientById(Long id) {

        return patientRepository.findById(id)
                .orElseThrow(() ->
                        new PatientNotFoundException(
                                "Patient not found with id: " + id));
    }

    // 4. Update patient details
    public Patient updatePatient(Long id, Patient updatedPatient) {

        Patient existing = getPatientById(id);

        existing.setName(updatedPatient.getName());
        existing.setAge(updatedPatient.getAge());
        existing.setGender(updatedPatient.getGender());
        existing.setWard(updatedPatient.getWard());
        existing.setDepartment(updatedPatient.getDepartment());
        existing.setDoctor(updatedPatient.getDoctor());
        existing.setAdmissionDate(updatedPatient.getAdmissionDate());

        if (updatedPatient.getStatus() != null
                && !updatedPatient.getStatus().isBlank()) {
            existing.setStatus(updatedPatient.getStatus());
        }

        return patientRepository.save(existing);
    }

    // 5. Discharge patient
    public Patient dischargePatient(Long id) {

        Patient existing = getPatientById(id);

        existing.setStatus("Discharged");

        return patientRepository.save(existing);
    }

    // 6. Delete patient
    public void deletePatient(Long id) {

        Patient patient = getPatientById(id);

        patientRepository.delete(patient);
    }

    // 7. Get total number of patients
    public long getTotalPatientCount() {

        return patientRepository.count();
    }

    // 8. Get admitted patient count
    public long getAdmittedPatientCount() {

        return patientRepository.countByStatus("Admitted");
    }

    // 9. Get discharged patient count
    public long getDischargedPatientCount() {

        return patientRepository.countByStatus("Discharged");
    }
}
