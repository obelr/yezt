import { useState } from "react";
export function Tabs({ defaultValue, children }){ const [val, setVal] = useState(defaultValue); return <div data-value={val}>{children(val, setVal)}</div> }
export function TabsList({children, className=""}){ return <div className={"inline-flex gap-2 border p-1 rounded-md "+className}>{children}</div> }
export function TabsTrigger({value, onClick, className="", children}){ return <button onClick={onClick} className={"px-3 py-1 text-sm rounded-md border "+className}>{children}</button> }
export function TabsContent({when, activeValue, children, className=""}){ return activeValue===when ? <div className={className}>{children}</div> : null }
