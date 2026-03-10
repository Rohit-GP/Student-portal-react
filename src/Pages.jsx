import { Link, useParams, useNavigate } from "react-router-dom";

export function Home() {
  return <h2>Home Page</h2>;
}

export function About() {
  return <h2>About Page</h2>;
}

export function Courses() {

  const courses=[1,2,3];

  return (
    <div>
      <h2>Courses</h2>

      {courses.map(id=>(
        <p key={id}>
          <Link to={`/courses/${id}`}>Course {id}</Link>
        </p>
      ))}

    </div>
  );
}

export function CourseDetails(){

  const {id}=useParams();

  return <h3>Course {id} Details</h3>;
}

export function Login({setRole}){

  const navigate=useNavigate();

  return(
    <div>
      <h2>Login</h2>

      <button onClick={()=>{
        setRole("student");
        navigate("/dashboard");
      }}>
        Student Login
      </button>

      <br/><br/>

      <button onClick={()=>{
        setRole("admin");
        navigate("/admin");
      }}>
        Admin Login
      </button>

    </div>
  );
}

export function Dashboard(){
  return <h2>Student Dashboard</h2>;
}

export function Admin() {
  return (
    <div>
      <h2>Admin Page</h2>

      <Link to="/admin/addcourse">Add Course</Link>
    </div>
  );
}

export function AddCourse(){
  return <h3>Add Course Page</h3>;
}

export function Unauthorized(){
  return <h2>Unauthorized Access</h2>;
}

export function NotFound(){
  return <h2>Page Not Found</h2>;
}