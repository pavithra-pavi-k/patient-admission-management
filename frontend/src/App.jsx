
import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'

const API_URL = '/api/patients'

const emptyPatient = {
  name: '',
  age: '',
  gender: '',
  ward: '',
  department: '',
  doctor: '',
  admissionDate: '',
  status: 'Admitted'
}

const genders = ['Male', 'Female', 'Other']

const wards = [
  'General',
  'ICU',
  'Emergency',
  'Pediatrics'
]

const departments = [
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'General Medicine'
]

const doctors = [
  'Dr. Sharma',
  'Dr. Patel',
  'Dr. Kumar',
  'Dr. Reddy'
]

const statuses = ['Admitted', 'Discharged']

// Get today's date in YYYY-MM-DD format using local time.
const getToday = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function App() {
  const [patients, setPatients] = useState([])
  const [form, setForm] = useState({ ...emptyPatient })

  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [wardFilter, setWardFilter] = useState('All')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [doctorFilter, setDoctorFilter] = useState('All')

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [actionId, setActionId] = useState(null)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Load patients from Spring Boot backend.
  const loadPatients = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Unable to load patient records.')
      }

      const data = await response.json()

      if (!Array.isArray(data)) {
        throw new Error('Invalid response received from server.')
      }

      setPatients(data)
    } catch (err) {
      setError(
        err.message || 'Unable to connect to the backend server.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadPatients()
  }, [loadPatients])

  // Search and apply all filters.
  const filteredPatients = useMemo(() => {
    const searchText = search.trim().toLowerCase()

    return patients.filter(patient => {
      const matchesSearch =
        String(patient.id).includes(searchText) ||
        patient.name?.toLowerCase().includes(searchText) ||
        patient.department?.toLowerCase().includes(searchText) ||
        patient.doctor?.toLowerCase().includes(searchText) ||
        patient.ward?.toLowerCase().includes(searchText)

      const matchesStatus =
        statusFilter === 'All' ||
        patient.status === statusFilter

      const matchesWard =
        wardFilter === 'All' ||
        patient.ward === wardFilter

      const matchesDepartment =
        departmentFilter === 'All' ||
        patient.department === departmentFilter

      const matchesDoctor =
        doctorFilter === 'All' ||
        patient.doctor === doctorFilter

      return (
        matchesSearch &&
        matchesStatus &&
        matchesWard &&
        matchesDepartment &&
        matchesDoctor
      )
    })
  }, [
    patients,
    search,
    statusFilter,
    wardFilter,
    departmentFilter,
    doctorFilter
  ])

  // Dashboard statistics.
  const admitted = patients.filter(
    patient => patient.status === 'Admitted'
  ).length

  const discharged = patients.filter(
    patient => patient.status === 'Discharged'
  ).length

  // Open Add Patient form.
  const openAddForm = () => {
    setForm({ ...emptyPatient })
    setEditingId(null)
    setShowForm(true)
    setError('')
    setSuccess('')
  }

  // Open Edit Patient form.
  const openEditForm = patient => {
    setForm({
      name: patient.name || '',
      age: String(patient.age ?? ''),
      gender: patient.gender || '',
      ward: patient.ward || '',
      department: patient.department || '',
      doctor: patient.doctor || '',
      admissionDate: patient.admissionDate || '',
      status: patient.status || 'Admitted'
    })

    setEditingId(patient.id)
    setShowForm(true)
    setError('')
    setSuccess('')
  }

  // Handle input changes.
  const handleChange = event => {
    const { name, value } = event.target

    // Prevent future admission dates.
    if (name === 'admissionDate' && value > getToday()) {
      setError('Admission date cannot be in the future.')
      return
    }

    setError('')

    setForm(previous => ({
      ...previous,
      [name]: value
    }))
  }

  // Handle patient name separately.
  const handleNameChange = event => {
    const value = event.target.value.replace(/[^a-zA-Z ]/g, '')

    setError('')

    setForm(previous => ({
      ...previous,
      name: value
    }))
  }

  // Validate all patient information.
  const validatePatient = () => {
    const trimmedName = form.name.trim()

    // Name validation.
    if (!trimmedName) {
      return 'Please enter the patient name.'
    }

    if (!/^[a-zA-Z ]+$/.test(trimmedName)) {
      return 'Patient name should contain letters and spaces only.'
    }

    // Age validation: 0 to 120.
    const age = Number(form.age)

    if (
      form.age === '' ||
      !Number.isInteger(age) ||
      age < 0 ||
      age > 120
    ) {
      return 'Age must be a whole number between 0 and 120.'
    }

    // Gender validation.
    if (!genders.includes(form.gender)) {
      return 'Please select a valid gender.'
    }

    // Ward validation.
    if (!wards.includes(form.ward)) {
      return 'Please select a valid ward.'
    }

    // Department validation.
    if (!departments.includes(form.department)) {
      return 'Please select a valid department.'
    }

    // Doctor validation.
    if (!doctors.includes(form.doctor)) {
      return 'Please select a valid doctor.'
    }

    // Admission date validation.
    if (!form.admissionDate) {
      return 'Please select the admission date.'
    }

    if (form.admissionDate > getToday()) {
      return 'Admission date cannot be in the future.'
    }

    // Status validation.
    if (!statuses.includes(form.status)) {
      return 'Please select a valid patient status.'
    }

    return null
  }

  // Add or update patient.
  const handleSubmit = async event => {
    event.preventDefault()

    setError('')
    setSuccess('')

    const validationError = validatePatient()

    if (validationError) {
      setError(validationError)
      return
    }

    const patientData = {
      ...form,
      name: form.name.trim(),
      age: Number(form.age)
    }

    try {
      setSaving(true)

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(patientData)
      })

      if (!response.ok) {
        const message = await response.text()

        throw new Error(
          message || 'Unable to save patient. Please check the entered details.'
        )
      }

      setShowForm(false)
      setForm({ ...emptyPatient })
      setEditingId(null)

      await loadPatients()

      setSuccess(
        editingId
          ? 'Patient updated successfully!'
          : 'Patient added successfully!'
      )
    } catch (err) {
      setError(err.message || 'Something went wrong while saving.')
    } finally {
      setSaving(false)
    }
  }

  // Discharge patient.
  const dischargePatient = async id => {
    const confirmed = window.confirm(
      'Are you sure you want to discharge this patient?'
    )

    if (!confirmed) return

    try {
      setActionId(id)
      setError('')
      setSuccess('')

      const response = await fetch(`${API_URL}/${id}/discharge`, {
        method: 'PATCH'
      })

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || 'Unable to discharge patient.')
      }

      await loadPatients()
      setSuccess('Patient discharged successfully!')
    } catch (err) {
      setError(err.message || 'Unable to discharge patient.')
    } finally {
      setActionId(null)
    }
  }

  // Delete patient.
  const deletePatient = async id => {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this patient?'
    )

    if (!confirmed) return

    try {
      setActionId(id)
      setError('')
      setSuccess('')

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || 'Unable to delete patient.')
      }

      await loadPatients()
      setSuccess('Patient deleted successfully!')
    } catch (err) {
      setError(err.message || 'Unable to delete patient.')
    } finally {
      setActionId(null)
    }
  }

  // Close form.
  const closeForm = () => {
    setShowForm(false)
    setForm({ ...emptyPatient })
    setEditingId(null)
    setError('')
  }

  // Reset filters.
  const resetFilters = () => {
    setSearch('')
    setStatusFilter('All')
    setWardFilter('All')
    setDepartmentFilter('All')
    setDoctorFilter('All')
  }

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div>
          <h1>Patient Management System</h1>
          <p>Manage patients and hospital records</p>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={openAddForm}
          disabled={saving}
        >
          + Add Patient
        </button>
      </header>

      {/* Error message */}
      {error && (
        <div className="error-message" role="alert">
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError('')}
            aria-label="Close error"
          >
            ×
          </button>
        </div>
      )}

      {/* Success message */}
      {success && (
        <div className="success-message" role="status">
          <span>{success}</span>

          <button
            type="button"
            onClick={() => setSuccess('')}
            aria-label="Close success message"
          >
            ×
          </button>
        </div>
      )}

      {/* Dashboard statistics */}
      <section className="stats">
        <div className="stat-card">
          <span>Total Patients</span>
          <h2>{patients.length}</h2>
        </div>

        <div className="stat-card">
          <span>Admitted Patients</span>
          <h2>{admitted}</h2>
        </div>

        <div className="stat-card">
          <span>Discharged Patients</span>
          <h2>{discharged}</h2>
        </div>
      </section>

      {/* Add and Edit Patient Form */}
      {showForm && (
        <section className="form-card">
          <h2>
            {editingId ? 'Edit Patient' : 'Add New Patient'}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              {/* Patient Name */}
              <input
                name="name"
                type="text"
                placeholder="Patient Name"
                value={form.name}
                onChange={handleNameChange}
                pattern="[A-Za-z ]+"
                title="Name should contain letters and spaces only"
                maxLength={100}
                required
              />

              {/* Age: 0 to 120 */}
              <input
                name="age"
                type="number"
                placeholder="Age"
                min="0"
                max="120"
                step="1"
                value={form.age}
                onChange={handleChange}
                required
              />

              {/* Gender */}
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>

                {genders.map(gender => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
              </select>

              {/* Ward */}
              <select
                name="ward"
                value={form.ward}
                onChange={handleChange}
                required
              >
                <option value="">Select Ward</option>

                {wards.map(ward => (
                  <option key={ward} value={ward}>
                    {ward}
                  </option>
                ))}
              </select>

              {/* Department */}
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>

                {departments.map(department => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </select>

              {/* Doctor */}
              <select
                name="doctor"
                value={form.doctor}
                onChange={handleChange}
                required
              >
                <option value="">Select Doctor</option>

                {doctors.map(doctor => (
                  <option key={doctor} value={doctor}>
                    {doctor}
                  </option>
                ))}
              </select>

              {/* Admission Date */}
              <input
                name="admissionDate"
                type="date"
                value={form.admissionDate}
                onChange={handleChange}
                max={getToday()}
                required
              />

              {/* Patient Status */}
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                required
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

            </div>

            {/* Form buttons */}
            <div className="form-actions">
              <button
                type="submit"
                className="primary-btn"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Patient'
                    : 'Save Patient'}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={closeForm}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Patient Records */}
      <section className="patient-section">

        <div className="section-header">
          <h2>Patient Records</h2>

          <div className="filters">

            {/* Search */}
            <input
              type="search"
              placeholder="Search by name, ID, ward..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={event => setStatusFilter(event.target.value)}
            >
              <option value="All">All Status</option>

              {statuses.map(status => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            {/* Ward Filter */}
            <select
              value={wardFilter}
              onChange={event => setWardFilter(event.target.value)}
            >
              <option value="All">All Wards</option>

              {wards.map(ward => (
                <option key={ward} value={ward}>
                  {ward}
                </option>
              ))}
            </select>

            {/* Department Filter */}
            <select
              value={departmentFilter}
              onChange={event => setDepartmentFilter(event.target.value)}
            >
              <option value="All">All Departments</option>

              {departments.map(department => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>

            {/* Doctor Filter */}
            <select
              value={doctorFilter}
              onChange={event => setDoctorFilter(event.target.value)}
            >
              <option value="All">All Doctors</option>

              {doctors.map(doctor => (
                <option key={doctor} value={doctor}>
                  {doctor}
                </option>
              ))}
            </select>

            {/* Reset Filters */}
            <button
              type="button"
              className="cancel-btn"
              onClick={resetFilters}
            >
              Reset Filters
            </button>

          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <p className="message">
            Showing {filteredPatients.length} of {patients.length} patients
          </p>
        )}

        {/* Loading and patient results */}
        {loading ? (
          <p className="message">Loading patients...</p>
        ) : filteredPatients.length === 0 ? (
          <p className="message">
            No patient records found. Try changing your search or filters.
          </p>
        ) : (

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th>Ward</th>
                  <th>Department</th>
                  <th>Doctor</th>
                  <th>Admission Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredPatients.map(patient => (
                  <tr key={patient.id}>
                    <td>{patient.id}</td>
                    <td>{patient.name}</td>
                    <td>{patient.age}</td>
                    <td>{patient.gender}</td>
                    <td>{patient.ward}</td>
                    <td>{patient.department}</td>
                    <td>{patient.doctor}</td>
                    <td>{patient.admissionDate}</td>

                    <td>
                      <span
                        className={`status ${patient.status?.toLowerCase()}`}
                      >
                        {patient.status}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">

                        {/* Edit */}
                        <button
                          type="button"
                          className="edit-btn"
                          onClick={() => openEditForm(patient)}
                          disabled={actionId !== null || saving}
                        >
                          Edit
                        </button>

                        {/* Discharge */}
                        {patient.status === 'Admitted' && (
                          <button
                            type="button"
                            className="discharge-btn"
                            onClick={() => dischargePatient(patient.id)}
                            disabled={actionId !== null || saving}
                          >
                            {actionId === patient.id
                              ? 'Processing...'
                              : 'Discharge'}
                          </button>
                        )}

                        {/* Delete */}
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => deletePatient(patient.id)}
                          disabled={actionId !== null || saving}
                        >
                          Delete
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </section>
    </div>
  )
}

export default App
