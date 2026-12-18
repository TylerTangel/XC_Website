import "../css/Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [psw, setPsw] = useState("");

  const [error, setError] = useState("");
  const [errorBox, setErrorBox] = useState(0);

  const allowedStuEmailPattern = /^[a-z]+\.[a-z]+@(my\.maryvillecollege\.edu)$/i;
  const allowedAdmEmailPattern = /^[a-z]+\.[a-z]+@(maryvillecollege\.edu)$/i;

  function clearErrorOnType(boxNumber) {
    if (errorBox === boxNumber) {
      setError("");
      setErrorBox(0);
    }
  }

  async function validate(event) {
    event.preventDefault();
    setError("");

    let trimmedE = email.trim();
    let trimmedP = psw.trim();

    if (!allowedStuEmailPattern.test(trimmedE) && !allowedAdmEmailPattern.test(trimmedE)) {
      setError("Maryville College email was entered incorrectly");
      setErrorBox(1);
      return;
    }

    try {
      const newUser = {
        useremail: trimmedE.toLowerCase().replace(/'/g, "''"),
        userpsw: trimmedP.replace(/'/g, "''"),
      };

      const response = await fetch("http://localhost/reactapp/loginReadData.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

    let result = {};
    result = await response.json();

    if (!response.ok) {
      if (response.status === 409) {
        setError("Account does not exist");
        setErrorBox(1);
      } else if (response.status === 412) {
        setError("Password is incorrect");
        setErrorBox(2);
      } else {
        setError(result.error || "Unexpected server error");
      }
      return;
    }

    const isStudent = Number(result.student) === 1;
    localStorage.setItem("userID", result.userID);
    navigate(isStudent ? "/student" : "/admin", {
      state: {
        firstName: result.fname,
        userID: result.userID
      },
    });

    } catch (err) {
      console.error("Signup error:", err);
      setError(err.message);
    }
  }
  return (
      <div className="lomain">
        <div className="head"><h1 className="title">Maryville Log In</h1></div>
        <form onSubmit={validate}>
          <div className="container">

            <label htmlFor="email"><b>Email</b></label>
            <input className={errorBox === 1 ? "err-box" : "login-input"}
                value={email}
                onChange={e => {setEmail(e.target.value); clearErrorOnType(1);}}
                type="text" placeholder="Enter Email" name="email" required/>

            <label htmlFor="psw"><b>Password</b></label>
            <input className={errorBox === 2 ? "err-box" : "login-input"}
                value={psw}
                onChange={e => {setPsw(e.target.value); clearErrorOnType(2);}}
                type="password" placeholder="Enter Password" name="psw" required/>

            {error && (<div id="serr-msg">{error}</div>)}

            <button className="login-button" type="submit"><b>Login</b></button>
            <p className="signup-text">Don't have an account? <Link className="signup-link" to="/signup">Sign Up</Link></p>

          </div>
        </form>
      </div>
  );
}

export default Login;
