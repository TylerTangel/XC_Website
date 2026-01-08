import "../css/ClassAdd.css";
import TimeAdd from "../components/TimeAdd";

function ClassAdd({ props, data, index, updateClass, updateTime, addTime, error, errorBox, errorTime, errorEntry }) {
  const MaxTimes = 5;

  const handleAddTime = () => {
    if (data.times.length >= MaxTimes) {
      alert("Only 5 times allowed per class");
      return;
    }

    addTime(index);
  };
  return (
      <div className="clmain">
        <div className="head"><h1 className="title">{props.title}</h1></div>
        <div className="class-form">
          <div className="container">
            <label htmlFor="coursecode"><b>Course Code</b></label>
            <input className={errorBox === 1 ? "err-box" : "classadd-input"} type="text" placeholder="Search Course" name="coursecode"
            value={data.courseCode}
            onChange={(e) => updateClass(index, { courseCode: e.target.value })}/>
            {data.times.map((t, i) => (
              <TimeAdd
                key={i}
                data={t}
                update={(value) => updateTime(index, i, value)}
                errorBox={errorEntry === index + 1 && errorTime === i + 1 ? errorBox : ""}
              />
            ))}
            {error && (<div id="clerr-msg">{error}</div>)}
            <p className="more-options">Does this class meet at different times on other days? 
                <button className="class-times" type="button" onClick={handleAddTime}>
                    <u>Add More Times</u>
                </button>
            </p>
          </div>
        </div>
      </div>
  );
}

export default ClassAdd;