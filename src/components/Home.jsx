import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("https://job-tracker-backend-2-u47x.onrender.com/jobs")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <h2>Job Applications</h2>
      {data.length > 0 ? (
        data.map((d) => (
          <div className="job-card" key={d.id}>
            <h3>{d.company} — {d.position}</h3>
            <p><b>Status:</b> {d.status}</p>
            <p><b>Date Applied:</b> {d.dateApplied}</p>
          </div>
        ))
      ) : (
        <h3>No job applications found</h3>
      )}
    </>
  );
}

export default Home;
