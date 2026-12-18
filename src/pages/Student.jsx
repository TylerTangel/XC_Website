import { useState } from "react";
import { useLocation } from "react-router-dom";
import "../css/Student.css";
import ClassAdd from "../components/ClassAdd";

function Student() {
  const location = useLocation();
  const userID = location.state?.userID || localStorage.getItem("userID");
  const MaxClasses = 18;

  const [classes, setClasses] = useState([
    { courseCode: "", times: [{ start: "", end: "", days: [] }] },
    { courseCode: "", times: [{ start: "", end: "", days: [] }] },
    { courseCode: "", times: [{ start: "", end: "", days: [] }] },
    { courseCode: "", times: [{ start: "", end: "", days: [] }] }
  ]);

  // ADD A NEW CLASS
  const addClass = () => {
    if (classes.length >= MaxClasses) {
      alert("Only 18 classes allowed per athlete");
      return;
    }

    setClasses([
      ...classes,
      { courseCode: "", times: [{ start: "", end: "", days: [] }] }
    ]);
  };

  // ADD A NEW TIME TO A CLASS
  const addTime = (classIndex) => {
  setClasses(prev =>
      prev.map((cls, i) =>
        i === classIndex
          ? {
              ...cls,
              times: [...cls.times, { start: "", end: "", days: [] }]
            }
          : cls
      )
    );
  };

  // UPDATE CLASS FIELDS
  const updateClass = (index, newValue) => {
    const updated = [...classes];
    updated[index] = { ...updated[index], ...newValue };
    setClasses(updated);
  };

  // UPDATE A TIME OBJECT FOR A CLASS
  const updateTime = (classIndex, timeIndex, newValue) => {
    const updated = [...classes];
    updated[classIndex].times[timeIndex] = {
      ...updated[classIndex].times[timeIndex],
      ...newValue
    };
    setClasses(updated);
  };

  // CHECKS EMPTY ENTRIES
  function isClassEmpty(cls) {
    const noCode = cls.courseCode.trim() === "";
    const allTimesEmpty = cls.times.every(
      t => t.start === "" && t.end === "" && t.days.length === 0
    );
    return noCode && allTimesEmpty;
  }

  // CHECKS EMPTY TIME SLOTS
  function cleanTimes(cls) {
    return {
      ...cls,
      times: cls.times.filter(
        t => !(t.start === "" && t.end === "" && t.days.length === 0)
      )
    };
  }

  // TESTING SUBMISSION
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [bigError, setBigError] = useState("");
  const [specificError, setSpecificError] = useState("");
  const [errorEntry, setErrorEntry] = useState(0);
  const [errorTime, setErrorTime] = useState(0);
  const [errorInput, setErrorInput] = useState(0);

  const allowedCourseCodePattern = /^[A-Z]{3}\d{3}$/i;

  // VALIDATE SUBMISSION
  async function validate(event) {
    event.preventDefault();
    setBigError("");
    setSpecificError("");
    setErrorInput(0);

    // DELETE EMPTY ENTRIES
    let cleaned = classes.filter(cls => !isClassEmpty(cls));
    if (cleaned.length === 0) {
      setBigError("You must enter at least one class.");
      return;
    }
    setClasses(cleaned);

    // DELETE EMPTY EXTRA TIMES
    cleaned = cleaned.map(cls => cleanTimes(cls));
    for (let i = 0; i < cleaned.length; i++) {
      if (cleaned[i].courseCode.trim() !== "" && cleaned[i].times.length === 0) {
        setBigError(`Error with Class #${i + 1}`);
        setSpecificError("You must enter at least one time slot");
        setErrorEntry(i + 1);
        setErrorTime(1);
        setErrorInput(2);
        return;
      }
    }
    setClasses(cleaned);

    // CHECK COURSE CODE AND PARTIAL ENTRIES
    for (let i = 0; i < cleaned.length; i++) {
    const course = cleaned[i].courseCode.trim().toUpperCase();;

    if (!allowedCourseCodePattern.test(course)) {
      setBigError(`Error with Class #${i + 1}`);
      setSpecificError("Invalid Course Code");
      setErrorEntry(i + 1);
      setErrorInput(1);
      return;
    }

    for (let t = 0; t < cleaned[i].times.length; t++) {
      const time = cleaned[i].times[t];

      if (time.start.trim() === "") {
        setBigError(`Error with Class #${i + 1}`);
        setSpecificError("Missing Start Time");
        setErrorEntry(i + 1);
        setErrorTime(t + 1);
        setErrorInput(2);
        return;
      }

      if (time.end.trim() === "") {
        setBigError(`Error with Class #${i + 1}`);
        setSpecificError("Missing End Time");
        setErrorEntry(i + 1);
        setErrorTime(t + 1);
        setErrorInput(3);
        return;
      }

      if (time.days.length === 0) {
        setBigError(`Error with Class #${i + 1}`);
        setSpecificError("Missing Day(s) Of The Week");
        setErrorEntry(i + 1);
        setErrorTime(t + 1);
        setErrorInput(4);
        return;
      }
    }
  }

  try {
    setError("");
    setSuccess("");

    const newUser = {
      userID,
      userclasses: cleaned.map(cls => ({
        ...cls,
        courseCode: cls.courseCode.trim().toUpperCase(),
        times: cls.times
      }))
    };

    const response = await fetch("http://localhost/reactapp/studentAddData.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    let result = {};

    try {
      result = await response.json();
    } catch {
      result = {};
    }

    if (!response.ok) {
      setError(result.error || "Unable to submit schedule.");
      return;
    }

    setSuccess("Your schedule was submitted successfully!");

  } catch {
    setError("Unable to connect to the server. Please try again.");
  }
  };

  return (
    <div className="stmain">
      <form onSubmit={validate}>
        {classes.map((cls, index) => (
          <ClassAdd
            key={index}
            props={{ title: `Class Entry #${index + 1}` }}
            data={cls}
            index={index}
            updateClass={updateClass}
            updateTime={updateTime}
            addTime={addTime}
            error={errorEntry === index + 1 ? specificError : ""}
            errorTime={errorTime}
            errorBox={errorEntry === index + 1 ? errorInput : ""}
            errorEntry={errorEntry}
          />
        ))}
        {bigError && <div id="sterr-msg">{bigError}</div>}
        {error && <div id="sterr-msg">{error}</div>}
        {success && <div id="stsuccess-msg">{success}</div>}
        <div className="stbutton">
          <button className="maroon-button" type="button" onClick={addClass}><b>Add Entry</b></button>
          <button className="maroon-button" type="submit"><b>Submit</b></button>
        </div>
      </form>
    </div>
  );
}

export default Student;
