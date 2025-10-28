export function Dialog({ open, onOpenChange, children }){ return open ? <div className="fixed inset-0 z-50 grid place-items-center bg-black/30" onClick={()=>onOpenChange(false)}>{children}</div> : null }
export function DialogContent({ children, className=""}){ return <div className={"bg-white p-4 rounded-xl w-[min(640px,92vw)]"} onClick={(e)=>e.stopPropagation()}>{children}</div> }
export function DialogHeader({ children }){ return <div className="mb-2">{children}</div> }
export function DialogTitle({ children }){ return <h3 className="text-lg font-semibold">{children}</h3> }
export function DialogDescription({ children }){ return <p className="text-sm text-gray-500">{children}</p> }
export function DialogFooter({ children }){ return <div className="mt-4 flex justify-end gap-2">{children}</div> }
