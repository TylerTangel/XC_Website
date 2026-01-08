import "../css/Signup.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [email, setEmail] = useState("");
  const [psw, setPsw] = useState("");
  const [repsw, setRePsw] = useState("");

  const [error, setError] = useState("");
  const [errorBox, setErrorBox] = useState(0);

  const allowedStuEmailPattern = /^[a-z]+\.[a-z]+@(my\.maryvillecollege\.edu)$/i;
  const allowedAdmEmailPattern = /^[a-z]+\.[a-z]+@(maryvillecollege\.edu)$/i;
  const allowedName = /^[a-z]+(?:[-'][a-z]+)*$/i;
  const allowedPasswordPattern = /^(?=.*[A-Z])(?=.*\d).{10,}$/;

  function clearErrorOnType(boxNumber) {
    if (errorBox === boxNumber) {
      setError("");
      setErrorBox(0);
    }
  }

  async function validate(event) {
    event.preventDefault();
    setError("");

    let student = 1;
    let trimmedF = fName.trim();
    let trimmedL = lName.trim();
    let trimmedE = email.trim();
    let trimmedP = psw.trim();

    if (!allowedName.test(trimmedF)) {
      setError("First name can only contain letters, apostrophes, or hyphens");
      setErrorBox(1);
      return;
    }

    if (!allowedName.test(trimmedL)) {
      setError("Last name can only contain letters, apostrophes, or hyphens");
      setErrorBox(2);
      return;
    }

    if (allowedStuEmailPattern.test(trimmedE)) {
      student = 1;
    } else if (allowedAdmEmailPattern.test(trimmedE)) {
      student = 0;
    } else {
      setError("Email must be a valid Maryville College email");
      setErrorBox(3);
      return;
    }

    if (!allowedPasswordPattern.test(trimmedP)) {
      setError("Password must have at least 10 chars, 1 capital letter, and 1 number");
      setErrorBox(4);
      return;
    }

    if (trimmedP !== repsw.trim()) {
      setError("Passwords do not match");
      setErrorBox(5);
      return;
    }

    try {
      const newUser = {
        userfname: trimmedF.replace(/'/g, "''"),
        userlname: trimmedL.replace(/'/g, "''"),
        useremail: trimmedE.toLowerCase().replace(/'/g, "''"),
        userpsw: trimmedP.replace(/'/g, "''"),
        userstudent: student
      };

      const response = await fetch("http://localhost/reactapp/signupAddData.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

     if (!response.ok) {
      let result = {};
      try { result = await response.json(); } catch {}
      if (response.status === 409) setError("Account already exists");
      else setError(result.error || "Unexpected server error");
      return;
    }

     if (student === 1) {
      navigate("/student", { state: { firstName: trimmedF } });
    } else {
      navigate("/admin", { state: { firstName: trimmedF } });
    }

    } catch (err) {
      setError("Rerouting error");
    }
  }

  return (
    <div className="simain">
      <div className="head"><h1 className="title">XC Form Sign Up</h1></div>

      <form onSubmit={validate}>
        <div className="container">

          <div className="time-row">
            <div className="time-item">
              <label><b>First Name</b></label>
              <input
                className={errorBox === 1 ? "err-box" : "signup-input"}
                value={fName}
                onChange={e => {setFName(e.target.value); clearErrorOnType(1);}}
                type="text"
                placeholder="Enter First Name"
                required
              />
            </div>

            <div className="time-item">
              <label><b>Last Name</b></label>
              <input
                className={errorBox === 2 ? "err-box" : "signup-input"}
                value={lName}
                onChange={e => {setLName(e.target.value); clearErrorOnType(2);}}
                type="text"
                placeholder="Enter Last Name"
                required
              />
            </div>
          </div>

          <label><b>Email</b></label>
          <input
            className={errorBox === 3 ? "err-box" : "signup-input"}
            value={email}
            onChange={e => {setEmail(e.target.value); clearErrorOnType(3);}}
            type="text"
            placeholder="Enter Email"
            required
          />

          <label><b>Password</b></label>
          <input
            className={errorBox === 4 ? "err-box" : "signup-input"}
            value={psw}
            onChange={e => {setPsw(e.target.value); clearErrorOnType(4);}}
            type="password"
            placeholder="Enter Password"
            required
          />

          <label><b>Re-enter Password</b></label>
          <input
            className={errorBox === 5 ? "err-box" : "signup-input"}
            value={repsw}
            onChange={e => {setRePsw(e.target.value); clearErrorOnType(5);}}
            type="password"
            placeholder="Re-enter Password"
            required
          />

          <button className="signup-button" type="submit"><b>Sign Up</b></button>

          {error && (
            <div id="err-msg">
              {error}
            </div>
          )}

        </div>
      </form>
    </div>
  );
}

export default Signup;
