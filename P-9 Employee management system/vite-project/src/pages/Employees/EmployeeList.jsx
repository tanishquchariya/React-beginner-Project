import { useEffect, useState } from "react";
// import { updateEmployee } from "../../features/employees/employeeSlice";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [employeeData, setEmployeeData] = useState({
    name: "",
    email: "",
    department: "",
    position: "",
    joiningDate: "",
    status: "Active",
  });

  const [submitting, setSubmitting] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);
  const [patchingEmployeeId, setPatchingEmployeeId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // GET: Fetch all employees
  useEffect(() => {
    async function getEmployee() {
      try {
        const response = await fetch("http://localhost:3001/employees");

        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }

        const data = await response.json();

        console.log("Employees:", data);
        setEmployees(data);
      } catch (error) {
        console.log("Error:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    getEmployee();
  }, []);

  function handleEditEmployee(employee) {
    setEditingEmployeeId(employee.id);

    // ?? is the nullish coalescing operator.
    // It means: if the value is null or undefined, use the value after ??.

    setEmployeeData({
      name: employee.name ?? "",
      email: employee.email ?? "",
      department: employee.department ?? "",
      position: employee.position ?? "",
      joiningDate: employee.joiningDate ?? "",
      status: employee.status ?? "Active",
    });
  }

  // POST: Add a new employee
  async function handleAddEmployee(event) {
    event.preventDefault();

    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("http://localhost:3001/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });

      if (!response.ok) {
        throw new Error("Failed to add employee");
      }

      const newEmployee = await response.json();

      setEmployees((previousEmployees) => [...previousEmployees, newEmployee]);

      setEmployeeData({
        name: "",
        email: "",
        department: "",
        position: "",
        joiningDate: "",
        status: "Active",
      });

      console.log("Added employee:", newEmployee);
    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSubmitEmployee(event) {
    if (editingEmployeeId !== null) {
      await handleUpdateEmployee(event);
    } else {
      await handleAddEmployee(event);
    }
  }
  // PUT: Update the selected employee
  async function handleUpdateEmployee(event) {
    event.preventDefault();

    if (editingEmployeeId === null) {
      return;
    }

    setError("");
    setUpdating(true);

    try {
      const response = await fetch(
        `http://localhost:3001/employees/${editingEmployeeId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(employeeData),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to update employee");
      }

      const updatedData = await response.json();

      // Update the employee in React state
      setEmployees((previousEmployees) =>
        previousEmployees.map((employee) =>
          String(employee.id) === String(updatedData.id)
            ? updatedData
            : employee,
        ),
      );

      // Reset form after successful update
      setEditingEmployeeId(null);

      setEmployeeData({
        name: "",
        email: "",
        department: "",
        position: "",
        joiningDate: "",
        status: "Active",
      });

      console.log("Updated employee:", updatedData);
    } catch (error) {
      console.log("Update error:", error);
      setError(error.message);
    } finally {
      setUpdating(false);
    }
  }

  // PATCH: Update only employee status
  async function handleToggleStatus(employee) {
    const newStatus = employee.status === "Active" ? "Inactive" : "Active";

    setError("");
    setPatchingEmployeeId(employee.id);

    try {
      const response = await fetch(
        `http://localhost:3001/employees/${employee.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to update employee status");
      }

      const updatedEmployee = await response.json();

      setEmployees((previousEmployees) =>
        previousEmployees.map((item) =>
          String(item.id) === String(updatedEmployee.id)
            ? updatedEmployee
            : item,
        ),
      );
    } catch (error) {
      console.log("PATCH error:", error);
      setError(error.message);
    } finally {
      setPatchingEmployeeId(null);
    }
  }
  // DELETE: Remove an employee
  async function handleDeleteEmployee(employee) {
    setDeletingId(employee.id);
    setError("");
    try {
      const response = await fetch(
        `http://localhost:3001/employees/${employee.id}`,
        {
          method: "DELETE",
        },
      );
      if (!response.ok) {
        throw new Error("Failed to delete employee");
      }

      // Remove employee from React state after API success
      setEmployees((previousEmployees) =>
        previousEmployees.filter((item) => item.id !== employee.id),
      );
    } catch (error) {
      console.log("Delete error:", error);
      setError(error.message);
    } finally {
      setDeletingId(null);
    }
  }
  // Loading condition
  if (loading) {
    return <h2>Loading employees...</h2>;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page heading */}
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Employee Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your employee records
          </p>
        </div>

        {/* Error message */}
        {error && (
          <p className="rounded-lg bg-red-100 p-3 text-red-700">{error}</p>
        )}

        {/* Employee table */}
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-800 text-white">
              <tr>
                <th className="p-4">Actions</th>
                <th className="p-4">Employee ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Department</th>
                <th className="p-4">Position</th>
                <th className="p-4">Joining Date</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-6 text-center text-slate-500">
                    No employees found.
                  </td>
                </tr>
              ) : (
                employees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-b border-slate-200 hover:bg-slate-50"
                  >
                    {/* Edit button */}
                    <td className="p-4">
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleEditEmployee(employee)}
                          className="rounded-lg bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(employee)}
                          disabled={
                            String(patchingEmployeeId) === String(employee.id)
                          }
                          className={`ml-2 rounded-lg px-3 py-1 text-sm text-white disabled:opacity-50 ${
                            employee.status === "Active"
                              ? "bg-red-600 hover:bg-red-700"
                              : "bg-green-600 hover:bg-green-700"
                          }`}
                        >
                          {String(patchingEmployeeId) === String(employee.id)
                            ? "Updating..."
                            : employee.status === "Active"
                              ? "Deactivate"
                              : "Activate"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteEmployee(employee)}
                          disabled={String(deletingId) === String(employee.id)}
                          className="rounded-lg bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          {String(deletingId) === String(employee.id)
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </td>

                    <td className="p-4 text-sm">{employee.id}</td>
                    <td className="p-4 font-medium text-slate-800">
                      {employee.name}
                    </td>
                    <td className="p-4 text-sm">{employee.email}</td>
                    <td className="p-4">{employee.department}</td>
                    <td className="p-4">{employee.position}</td>
                    <td className="p-4">{employee.joiningDate}</td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          employee.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Add employee form */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-slate-800">
            {editingEmployeeId !== null ? "Edit Employee" : "Add New Employee"}
          </h2>

          <form
            onSubmit={handleSubmitEmployee}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <input
              className="rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              type="text"
              placeholder="Employee Name"
              value={employeeData.name}
              onChange={(e) =>
                setEmployeeData({
                  ...employeeData,
                  name: e.target.value,
                })
              }
              required
            />

            <input
              className="rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              type="email"
              placeholder="Employee Email"
              value={employeeData.email}
              onChange={(e) =>
                setEmployeeData({
                  ...employeeData,
                  email: e.target.value,
                })
              }
              required
            />

            <input
              className="rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              type="text"
              placeholder="Department"
              value={employeeData.department}
              onChange={(e) =>
                setEmployeeData({
                  ...employeeData,
                  department: e.target.value,
                })
              }
              required
            />

            <input
              className="rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              type="text"
              placeholder="Position"
              value={employeeData.position}
              onChange={(e) =>
                setEmployeeData({
                  ...employeeData,
                  position: e.target.value,
                })
              }
              required
            />

            <input
              className="rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
              type="date"
              value={employeeData.joiningDate}
              onChange={(e) =>
                setEmployeeData({
                  ...employeeData,
                  joiningDate: e.target.value,
                })
              }
              required
            />

            <select
              className="rounded-lg border border-slate-300 bg-white p-3 outline-none focus:border-blue-500"
              value={employeeData.status}
              onChange={(e) =>
                setEmployeeData({
                  ...employeeData,
                  status: e.target.value,
                })
              }
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button
              type="submit"
              disabled={submitting || updating}
              className="rounded-lg bg-blue-600 p-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50 sm:col-span-2 lg:col-span-3"
            >
              {submitting
                ? "Adding..."
                : updating
                  ? "Updating..."
                  : editingEmployeeId !== null
                    ? "Update Employee"
                    : "Add Employee"}
            </button>
            {editingEmployeeId !== null && (
              <button
                type="button"
                onClick={() => {
                  setEditingEmployeeId(null);
                  setEmployeeData({
                    name: "",
                    email: "",
                    department: "",
                    position: "",
                    joiningDate: "",
                    status: "Active",
                  });
                }}
                className="rounded-lg bg-slate-500 p-3 text-white hover:bg-slate-600 sm:col-span-2 lg:col-span-3"
              >
                Cancel Edit
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;
