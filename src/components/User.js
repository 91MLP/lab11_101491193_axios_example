import axios from "axios";
import { useState, useEffect } from "react";

export default function PersonList() {
  const [persons, setPersons] = useState([]);

  useEffect(() => {
    axios
      .get("https://randomuser.me/api/?results=10")
      .then((res) => {
        console.log(res.data);
        setPersons(res.data.results);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Random Users </h2>

      {persons.map((p, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "10px",
            width: "320px"
          }}
        >
          <img
            src={p.picture.thumbnail}
            alt="avatar"
            style={{ borderRadius: "50%" }}
          />
          <p>Name: {p.name.first} {p.name.last}</p>
          <p>Email: {p.email}</p>
          <p>Country: {p.location.country}</p>
        </div>
      ))}
    </div>
  );
}
