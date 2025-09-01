import React, { useEffect, useState } from "react";

export default function Fetch() {
  const [data, setData] = useState([{}]);
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://localhost:3000/data");
      const json = await res.json();
        setData([...data, json])
    };
    fetchData();
  }, []);
  return (
    <div>
      <p>{JSON.stringify(data)}</p>
    </div>
  );
}
