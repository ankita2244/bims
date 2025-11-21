import Sidebar from "../components/Sidebar";

export default function ViewStudents() {
  const students = [
    { id: 1, name: "Ankita Shah", rollNo: "S101", course: "MBBS" },
    { id: 2, name: "Rahul Mehta", rollNo: "S102", course: "BSc Nursing" },
    { id: 3, name: "Sneha Patel", rollNo: "S103", course: "Pharmacy" },
  ];

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <h3>All Students</h3>
        <table className="table table-striped mt-3">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Roll No</th>
              <th>Course</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.rollNo}</td>
                <td>{s.course}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
