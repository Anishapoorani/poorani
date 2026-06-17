function App(){
  return(
    <div style={{
      width:"700px",
      margin:"30px auto",
      padding:"25px",
      borderradius:"15px",
      boxshadow:
      "0 0 15px rgba(1, 3, 6, 0.4)"
    }}
    >

      <h1
style={{
  textAlign:"center"
}}

      >
learner registration
      </h1>
      <input

      type="text"
      placeholder="enter name"
      value={name}
      onChange={(e) =>
        setname(e.target.value)
      }
      style={inputstyle}
      >
      </input>

      <input
      type="email"
      placeholder="enter email"
      value={email}
      onChange={(e) =>
        setemail(e.target.value)
      }
      style={inputstyle}
      >

      </input>

      <input
      type="text"
      placeholder="enter department"
      value={department}
      onChange={(e) =>
        setdepartment(e.target.value)
      }
      style={inputstyle}
      >
      </input>
      <input
type="number"
placeholder="enter age"
value={age}
onChange={(e) =>
  setage(e.target.value)
}
style={inputstyle}
      >

      </input>

      <button
      onClick={handlesubmit}
      style={buttonstyle}
      >
{
  editindex !== null
  ?
  "update student"
  :
  "add student"
}
      </button>
      <h2>
        student list
      </h2>
      <table
      border="1"
      cellPadding="10"
      style={{
        width:"100%",
        borderCollapse:

        "collapse"
      }}
      >

      </table>
      <thead>
        <tr>
          <th>name</th>
          <th>email</th>
          <th>department</th>
          <th>age</th>
          <th>actions</th>
        </tr>
      </thead>
    </div>
  )
}     

import {useState, useEffect} form "react";
function App() {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [department,setDepartment] = useState("");
  const [age,setAge] = useState("");

  const [students, setStudents] = useState([]);

  const [editIndex, setEditIndex] = useState(null);
}
useEffect(() => {
  const savedStudents =
  JSON.parse(
    localStorage.getItem("students")
  ) || [];
  setStudents(savedStudents);
},[]);
const handleSubmit = () =>{
  if (
    name === "" ||
    email === "" ||
    department === "" ||
    age === "" 
  ) {
    alert("please fill all fields");
    return;
  
  }
  const student = {
    name,
    email,
    department, 
    age
  };
  if (editIndex !== null) {
    const updatedStudents = [...students];
    updatedStudents[editIndex] = students;
    setStudents(updatedStudents);
    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );
    setEditIndex(null);
  }
