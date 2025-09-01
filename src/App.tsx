import React, { useState } from 'react'
import ShowHello from "./comps/ShowHello"
import Fetch from './comps/Fetch'

export default function App() {
  // const [username, setUsername] = useState("");
  // const [data, setData] = useState([{}]);
  // const [reload, setReload] = useState(false);
  // fetch(' http://localhost:3000/data')
  // .then(res => res.json())
  // .then(json => setData(json))
  return (
    <div>
      {/* <input type="text" onChange={e =>setUsername( e.target.value)} />
      <button onClick={() => setReload(!reload)}>Reload</button> */}
      <ShowHello/>
      <Fetch/>
    </div>
  )
}

