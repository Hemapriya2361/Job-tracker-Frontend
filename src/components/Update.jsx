import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [msg, setMsg] = useState("");
  const [job, setJob] = useState({
    id: "",
    company: "",
    position: "",
    status: "",
    dateApplied: "",
  });

  const handleUpdate = async () => {
    try {
      const resp = await axios.put(`https://job-tracker-backend-2-u47x.onrender.com/jobs/${job.id}`, job);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg("Error: " + e.message);
    }
  };

  return (
    <>
      <h2>Update Job Application</h2>
      <input type="text" placeholder="Job ID to Update" onChange={(e) => setJob({ ...job, id: e.target.value })} />
      <input type="text" placeholder="Company Name" onChange={(e) => setJob({ ...job, company: e.target.value })} />
      <input type="text" placeholder="Position" onChange={(e) => setJob({ ...job, position: e.target.value })} />
      <input type="text" placeholder="Status" onChange={(e) => setJob({ ...job, status: e.target.value })} />
      <input type="date" onChange={(e) => setJob({ ...job, dateApplied: e.target.value })} />
      <button onClick={handleUpdate}>Update Job</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Update;
