import axios from "axios";
import { useEffect, useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    axios.get("http://localhost:8080/students")
      .then(res => setStudents(res.data));
  };

  const deleteStudent = (id) => {
    axios.delete("http://localhost:8080/students/" + id)
      .then(() => loadStudents());
  };

  const submit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8080/students", {
      name,
      email,
      course
    }).then(() => {
      alert("Student Added!");
      setName("");
      setEmail("");
      setCourse("");
      loadStudents(); // Refresh the list after adding
    });
  };

  return (
    <div>
      <h2>Add Student</h2>

      <form onSubmit={submit}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} /><br/><br/>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /><br/><br/>
        <input placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} /><br/><br/>
        <button type="submit">Add Student</button>
      </form>

      <h2>Student List</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;