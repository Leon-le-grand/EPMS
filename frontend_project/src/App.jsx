import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [activePage, setActivePage] = useState('employee')
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    employeeNumber: '',
    firstName: '',
    lastName: '',
    address: '',
    position: '',
    telephone: '',
    gender: '',
    hiredDate: '',
    department: '',
  })

  const menuItems = [
    { key: 'employee', label: 'Employee' },
    { key: 'department', label: 'Department' },
    { key: 'salaryReports', label: 'Salary Reports' },
    { key: 'logout', label: 'Logout' },
  ]

  useEffect(() => {
    getEmployees()
  }, [])

  async function getEmployees() {
    try {
      const response = await axios.get('http://localhost:1000/employees')
      setEmployees(response.data)
    } catch (error) {
      setMessage('Could not load employees from the backend.')
    }
  }

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (
      !formData.employeeNumber ||
      !formData.firstName ||
      !formData.lastName ||
      !formData.address ||
      !formData.position ||
      !formData.telephone ||
      !formData.gender ||
      !formData.hiredDate ||
      !formData.department
    ) {
      setMessage('Please fill in all employee fields.')
      return
    }

    try {
      setLoading(true)
      setMessage('')

      const response = await axios.post('http://localhost:1000/employees', formData)

      setEmployees([...employees, response.data])

      setFormData({
        employeeNumber: '',
        firstName: '',
        lastName: '',
        address: '',
        position: '',
        telephone: '',
        gender: '',
        hiredDate: '',
        department: '',
      })

      setMessage('Employee added successfully.')
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not save employee.')
    } finally {
      setLoading(false)
    }
  }

  function handleClear() {
    setFormData({
      employeeNumber: '',
      firstName: '',
      lastName: '',
      address: '',
      position: '',
      telephone: '',
      gender: '',
      hiredDate: '',
      department: '',
    })

    setMessage('')
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-6 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-xl font-bold text-slate-900">SmartPark HR System</h1>
            <div className="flex flex-wrap gap-2">
              {menuItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActivePage(item.key)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium ${
                    activePage === item.key
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200 text-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <div className="mb-8 rounded-2xl bg-slate-900 px-6 py-8 text-white">
          <h1 className="text-3xl font-bold">
            {activePage === 'employee' && 'Employee Form'}
            {activePage === 'department' && 'Department Page'}
            {activePage === 'salaryReports' && 'Salary Reports Page'}
            {activePage === 'logout' && 'Logout'}
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            {activePage === 'employee' &&
              'This form now sends employee data to the Express and MongoDB backend.'}
            {activePage === 'department' &&
              'This page will be used later to manage department code and department name.'}
            {activePage === 'salaryReports' &&
              'This page will later show monthly payroll and salary reports.'}
            {activePage === 'logout' &&
              'This is a simple placeholder for the logout option.'}
          </p>
        </div>

        {activePage === 'employee' && (
          <>
            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-2xl font-semibold">Add Employee</h2>

                {message && (
                  <p className="mb-4 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">
                    {message}
                  </p>
                )}

                <form onSubmit={handleSubmit} className="grid gap-4">
                  <div>
                    <label className="mb-1 block text-sm font-medium">Employee Number</label>
                    <input
                      type="text"
                      name="employeeNumber"
                      value={formData.employeeNumber}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      placeholder="EMP-001"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      placeholder="John"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      placeholder="Doe"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      placeholder="Kigali, Rwanda"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium">Position</label>
                    <input
                      type="text"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      placeholder="Manager"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium">Telephone</label>
                    <input
                      type="text"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      placeholder="0780000000"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium">Gender</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium">Hired Date</label>
                    <input
                      type="date"
                      name="hiredDate"
                      value={formData.hiredDate}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium">Department</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                      placeholder="Human Resource"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white disabled:opacity-60"
                    >
                      {loading ? 'Saving...' : 'Add Employee'}
                    </button>
                    <button
                      type="button"
                      onClick={handleClear}
                      className="rounded-lg bg-slate-300 px-4 py-2 font-medium text-slate-900"
                    >
                      Clear
                    </button>
                  </div>
                </form>
              </section>

              <section className="rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-2xl font-semibold">How It Works</h2>
                <div className="space-y-3 text-sm text-slate-600">
                  <p>1. Fill in the employee information.</p>
                  <p>2. Click Add Employee.</p>
                  <p>3. The form sends data to the Express backend.</p>
                  <p>4. The backend saves the employee in MongoDB.</p>
                  <p>5. The table below loads employee records from MongoDB.</p>
                </div>
              </section>
            </div>

            <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-2xl font-semibold">Employee Table</h2>

              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse border border-slate-300">
                  <thead>
                    <tr className="bg-slate-200 text-left">
                      <th className="border border-slate-300 px-3 py-2">Employee Number</th>
                      <th className="border border-slate-300 px-3 py-2">First Name</th>
                      <th className="border border-slate-300 px-3 py-2">Last Name</th>
                      <th className="border border-slate-300 px-3 py-2">Address</th>
                      <th className="border border-slate-300 px-3 py-2">Position</th>
                      <th className="border border-slate-300 px-3 py-2">Telephone</th>
                      <th className="border border-slate-300 px-3 py-2">Gender</th>
                      <th className="border border-slate-300 px-3 py-2">Hired Date</th>
                      <th className="border border-slate-300 px-3 py-2">Department</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.length === 0 ? (
                      <tr>
                        <td
                          colSpan="9"
                          className="border border-slate-300 px-3 py-4 text-center text-slate-500"
                        >
                          No employee data found in MongoDB yet.
                        </td>
                      </tr>
                    ) : (
                      employees.map((employee) => (
                        <tr key={employee._id} className="odd:bg-white even:bg-slate-50">
                          <td className="border border-slate-300 px-3 py-2">{employee.employeeNumber}</td>
                          <td className="border border-slate-300 px-3 py-2">{employee.firstName}</td>
                          <td className="border border-slate-300 px-3 py-2">{employee.lastName}</td>
                          <td className="border border-slate-300 px-3 py-2">{employee.address}</td>
                          <td className="border border-slate-300 px-3 py-2">{employee.position}</td>
                          <td className="border border-slate-300 px-3 py-2">{employee.telephone}</td>
                          <td className="border border-slate-300 px-3 py-2">{employee.gender}</td>
                          <td className="border border-slate-300 px-3 py-2">
                            {employee.hiredDate ? employee.hiredDate.slice(0, 10) : ''}
                          </td>
                          <td className="border border-slate-300 px-3 py-2">{employee.department}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {activePage === 'department' && (
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-semibold">Department</h2>
            <p className="text-slate-600">
              This page will contain the department form with fields like department code and
              department name.
            </p>
          </section>
        )}

        {activePage === 'salaryReports' && (
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-semibold">Salary Reports</h2>
            <p className="text-slate-600">
              This page will show salary reports such as gross salary, total deduction, net salary,
              and payment month.
            </p>
          </section>
        )}

        {activePage === 'logout' && (
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-2xl font-semibold">Logout</h2>
            <p className="text-slate-600">
              This is a placeholder logout page. Later, this button can clear login data and return
              the user to the login screen.
            </p>
          </section>
        )}
      </div>
    </main>
  )
}

export default App
