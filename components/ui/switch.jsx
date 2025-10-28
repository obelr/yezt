import { useState } from "react";
export function Switch({ checked=false, onCheckedChange }){
  const [state, setState] = useState(checked);
  return (
    <button onClick={()=>{ const v=!state; setState(v); onCheckedChange && onCheckedChange(v);}}
      className={"w-10 h-6 rounded-full relative transition " + (state? "bg-primary" : "bg-gray-300")}>
      <span className={"absolute top-0.5 h-5 w-5 rounded-full bg-white transition " + (state? "left-5":"left-0.5")}/>
    </button>
  );
}