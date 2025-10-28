import { useState } from "react";
export function Select({ value, onValueChange, children }){ return <div data-value={value}>{children}</div> }
export function SelectTrigger({ children, className="", onClick }){ return <button type="button" onClick={onClick} className={"h-9 w-full border rounded-md px-3 text-left "+className}>{children}</button> }
export function SelectValue({ placeholder }){ return <span>{placeholder}</span> }
export function SelectContent({ children }){ return <div className="hidden">{children}</div> } // placeholder - simple impl
export function SelectItem({ value, children, onSelect }){ return <div data-value={value}>{children}</div> }
