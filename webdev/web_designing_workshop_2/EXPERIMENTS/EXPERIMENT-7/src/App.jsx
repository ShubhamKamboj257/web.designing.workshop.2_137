import Student from "./Components/Student";
function App() {
return (
<div>
  <h1>Student Information</h1>
  <Student
    name="Shubham Kamboj"
    course="Computer Science"
    marks="92" />
  <Student
    name="Shubham Saini"
    course="CSE"
    marks="96" />
  <Student
    name="Shubho Sarkar"
    course="Mechanical"
    marks="87" />
  <br /><br /><br /><br />
  <p>Shubham Kamboj<br />CSE-27</p>
</div>
);
}
export default App;