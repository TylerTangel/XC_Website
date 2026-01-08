import "../css/TimeAdd.css";

function TimeAdd({ data, update, errorBox }) {
    const toggleDay = (day) => {
        const newDays = data.days.includes(day)
        ? data.days.filter(d => d !== day)   
        : [...data.days, day];              

        update({ days: newDays });
    };

    const isActive = (day) => data.days.includes(day);
  return (
    <div>
        <div className="time-row">
            <div className="time-item">
                <label htmlFor="srt"><b>Start Time</b></label>
                <input className={errorBox === 2 ? "err-box" : "classadd-input"} type="time" name="srt" value={data.start}
                onChange={e => update({ start: e.target.value })}></input>
            </div>
            <div className="time-item">
                <label htmlFor="end"><b>End Time</b></label>
                <input className={errorBox === 3 ? "err-box" : "classadd-input"} type="time" name="end" value={data.end}
                onChange={e => update({ end: e.target.value })}></input>
            </div>
        </div>
        <div className={errorBox === 4 ? "dotw-err-box" : "dotw-row"}>
            <div className="dotw-item">
                <button type="button"  
                onClick={() => toggleDay("M")}
                className={isActive("M") ? "active-day" : "maroon-button"}>M</button>
            </div>
            <div className="dotw-item">
                <button type="button"
                onClick={() => toggleDay("T")}
                className={isActive("T") ? "active-day" : "maroon-button"}>T</button>
            </div>
            <div className="dotw-item">
                <button type="button"
                onClick={() => toggleDay("W")}
                className={isActive("W") ? "active-day" : "maroon-button"}>W</button>
            </div>
            <div className="dotw-item">
                <button type="button"
                onClick={() => toggleDay("R")}
                className={isActive("R") ? "active-day" : "maroon-button"}>R</button>
            </div>
            <div className="dotw-item">
                <button type="button"
                onClick={() => toggleDay("F")}
                className={isActive("F") ? "active-day" : "maroon-button"}>F</button>
        </div>
        </div>
    </div>
  );
}

export default TimeAdd;