import './App.css'

function App() {
const isEmployed: boolean = false;
let name: string = "Ling-o, Christian Lee D.";
let personalinfo: string = "Pesonal Information";
let age: number = "18";
let gender: string = "Male";
let DateofBirth: string = "September 17, 2007";
let contactNo:number = "09948378541";
let address: string = "La Tinidad Beguet";
let education: string = "EDUCATION";
let college: string = "August 2025-present, Bachelor of Science in Information Technology, University of Baguio, Baguio City";
let HighSchool: string = "August 2019, San Jose School of La Trinidad, La Trinidad Benguet.";
let Elementary: string = "August 2012, ABC Elementary Vetec School, Shilan La trinidad Benguet.";
let awardsAndReco: string = "AWARDS AND RECOGNITION";
let Champion: string = " Unit 2 (G7) Bleachers gimmick Champion (G12) San Jose High School of La Trinidad";
let FirstRunnerUp: string = "Basketball (G12) San Jose High School of La Trinidad";
let otherAwards: string = "Hiphop 3rd runner up (G12) Mascot 4th runner up (mascot making, G12)";
let skillsAndTal: string = "SKILLS AND TALENTS";
let talent: string = "-Dancing, Chess, and Swimming";
  return (
    <>
      <h1>{name}</h1>
      <hr></hr>
      <hr></hr>

      <h2>{personalinfo}</h2>
      <br></br>

      <h3>age: {age}</h3>
      <h3>gender: {gender}</h3>
      <h3>Date of Birth: {DateofBirth}</h3>
      <h3>Contact No: {contactNo}</h3>
      <h3>Address: {address}</h3>
      <hr></hr>
      <hr></hr>

      <h2>{education}</h2>
      <br></br>

      <h3>College: {college}</h3>
      <h3>High School: {HighSchool}</h3>
      <h3>Elementary: {Elementary}</h3>
      <hr></hr>
      <hr></hr>

      <h2>{awardsAndReco}</h2>
      <br></br>

      <h3>Champion: {Champion}</h3>
      <h3>First Runner-up: {FirstRunnerUp}</h3>
      <h3>Other Awards: {otherAwards}</h3>
      <hr></hr>
      <hr></hr>

      <h2>{skillsAndTal}</h2>
      <br></br>

      <h3>{talent}</h3>
      <br></br>

      <div id ="con1">
      {isEmployed?(
      <p>person is Employed</p>
    ):(
      <p>person is not Employed</p>
      )}
      </div>
    </>
  )
}

export default App
