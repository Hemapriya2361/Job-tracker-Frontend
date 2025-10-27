import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [msg, setMsg] = useState("");
  const [id, setId] = useState("");

  const handleDelete = async () => {
    try {
      const resp = await axios.delete(`https://job-tracker-backend-2-u47x.onrender.com/jobs/${id}`);
      setMsg(resp.data.msg);
    } catch (e) {
      setMsg("Error: " + e.message);
    }
  };

  return (
    <>
      <h2>Delete Job Application</h2>
      <input type="text" placeholder="Enter Job ID" onChange={(e) => setId(e.target.value)} />
      <button onClick={handleDelete}>Delete Job</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Delete;
