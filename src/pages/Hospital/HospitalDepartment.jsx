
import React, { useState } from "react";
import {
  Hospital,
  Users,
  ClipboardCheck,
  Clock,
  Ticket,
  Plus,
  Search,
  CheckCircle,
  Stethoscope,
  Phone,
  Trash2,
} from "lucide-react";

function HospitalDepartment() {
  const [patients, setPatients] = useState([
    {
      id: 125,
      name: "Ram Sharma",
      age: 35,
      gender: "Male",
      phone: "9800000000",
      department: "Cardiology",
      status: "Waiting",
    },
    {
      id: 124,
      name: "Sita Thapa",
      age: 28,
      gender: "Female",
      phone: "9811111111",
      department: "Neurology",
      status: "Checked",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    department: "",
  });

  const [search, setSearch] = useState("");

  const totalPatients = patients.length;
  const checkedPatients = patients.filter(
    (p) => p.status === "Checked"
  ).length;
  const waitingPatients = patients.filter(
    (p) => p.status === "Waiting"
  ).length;

  const addPatient = (e) => {
    e.preventDefault();

    const newPatient = {
      ...form,
      id: patients.length
        ? Math.max(...patients.map((p) => p.id)) + 1
        : 1,
      status: "Waiting",
    };

    setPatients([newPatient, ...patients]);

    setForm({
      name: "",
      age: "",
      gender: "",
      phone: "",
      department: "",
    });
  };

  const toggleStatus = (id) => {
    setPatients(
      patients.map((p) =>
        p.id === id
          ? {
              ...p,
              status:
                p.status === "Waiting" ? "Checked" : "Waiting",
            }
          : p
      )
    );
  };

  const deletePatient = (id) => {
    setPatients(patients.filter((p) => p.id !== id));
  };

  const filteredPatients = patients.filter((p) =>
    `${p.name} APP-${p.id} ${p.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const stats = [
    {
      title: "Total Patients",
      value: totalPatients,
      icon: Users,
      color: "blue",
    },
    {
      title: "Checked Patients",
      value: checkedPatients,
      icon: ClipboardCheck,
      color: "green",
    },
    {
      title: "Waiting Patients",
      value: waitingPatients,
      icon: Clock,
      color: "orange",
    },
    {
      title: "Latest Application",
      value: patients.length
        ? `APP-${Math.max(...patients.map((p) => p.id))}`
        : "None",
      icon: Ticket,
      color: "purple",
    },
  ];

  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <header className="bg-white border-b px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-3 rounded-xl">
              <Hospital size={26} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-800">
                MediCare Hospital
              </h1>
              <p className="text-sm text-slate-500">
                Patient Management System
              </p>
            </div>
          </div>

          <div className="hidden sm:block text-sm text-slate-600">
            Admin Dashboard
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-5 md:p-8">

        {/* Heading */}
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-slate-800">
            Dashboard Overview
          </h2>
          <p className="text-slate-500 mt-1">
            Manage patient registrations and waiting queues.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white rounded-xl p-5 shadow-sm border border-slate-200"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-slate-500">
                      {item.title}
                    </p>
                    <h3 className="text-2xl font-bold mt-2 text-slate-800">
                      {item.value}
                    </h3>
                  </div>

                  <div className={`p-3 rounded-xl ${colors[item.color]}`}>
                    <Icon size={25} />
                  </div>
                </div>
              </div>
            );
          })}

        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">

          <div className="flex items-center gap-2 mb-6">
            <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">
              <Plus size={22} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Register New Patient
              </h3>
              <p className="text-sm text-slate-500">
                Enter patient information below.
              </p>
            </div>
          </div>

          <form onSubmit={addPatient}>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Patient Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="Enter patient name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Age
                </label>
                <input
                  required
                  type="number"
                  min="0"
                  max="120"
                  placeholder="Enter age"
                  value={form.age}
                  onChange={(e) =>
                    setForm({ ...form, age: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Gender
                </label>
                <select
                  required
                  value={form.gender}
                  onChange={(e) =>
                    setForm({ ...form, gender: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                <input
                  required
                  type="tel"
                  placeholder="Enter phone number"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Department
                </label>
                <select
                  required
                  value={form.department}
                  onChange={(e) =>
                    setForm({ ...form, department: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Department</option>
                  <option>Cardiology</option>
                  <option>Neurology</option>
                  <option>Orthopedics</option>
                  <option>Dermatology</option>
                  <option>General Medicine</option>
                  <option>Pediatrics</option>
                  <option>ENT</option>
                </select>
              </div>

            </div>

            <button
              type="submit"
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 font-medium transition"
            >
              <Plus size={19} />
              Register Patient
            </button>

          </form>
        </div>

        {/* Patient Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

          <div className="p-6 flex flex-col sm:flex-row justify-between gap-4">

            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Patient Queue
              </h3>
              <p className="text-sm text-slate-500">
                View and manage registered patients.
              </p>
            </div>

            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-3 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search patient..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-lg pl-10 pr-4 py-2.5 w-full outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-slate-50 text-slate-600 text-sm">
                <tr>
                  <th className="px-6 py-4">Application No.</th>
                  <th className="px-6 py-4">Patient Name</th>
                  <th className="px-6 py-4">Age / Gender</th>
                  <th className="px-6 py-4">Department</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y">

                {filteredPatients.map((patient) => (

                  <tr key={patient.id} className="hover:bg-slate-50">

                    <td className="px-6 py-4 font-semibold text-blue-600">
                      APP-{patient.id}
                    </td>

                    <td className="px-6 py-4 font-medium">
                      {patient.name}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {patient.age} / {patient.gender}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {patient.department}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {patient.phone}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          patient.status === "Checked"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {patient.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">

                        <button
                          onClick={() => toggleStatus(patient.id)}
                          title="Change patient status"
                          className="text-green-600 hover:text-green-800"
                        >
                          <CheckCircle size={20} />
                        </button>

                        <button
                          onClick={() => deletePatient(patient.id)}
                          title="Delete patient"
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 size={19} />
                        </button>

                      </div>
                    </td>

                  </tr>

                ))}

                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center py-10 text-slate-500">
                      No patients found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>
          </div>

        </div>

      </main>
    </div>
  );
}

export default HospitalDepartment;
