"use client";

import { useState } from "react";

export default function Home() {

  const [count,setCount]=useState(0)

  return (
    <div style={{padding:"40px"}}>

      <h1>CI/CD Demo App</h1>

      <h2>Counter: {count}</h2>

      <button onClick={()=>setCount(count+1)}>
        Increase
      </button>

    </div>
  );
}