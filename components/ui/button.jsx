import clsx from "clsx";
export function Button({ className="", variant="default", size="md", ...props }){
  const base = "inline-flex items-center justify-center px-3 py-2 text-sm font-medium transition rounded-md";
  const variants = {
    default: "bg-primary text-white hover:opacity-90",
    outline: "border border-gray-300 hover:bg-gray-50",
    ghost: "hover:bg-gray-100"
  };
  const sizes = { sm:"h-8 px-3", md:"h-9 px-4", lg:"h-10 px-5" };
  return <button className={clsx(base, variants[variant], sizes[size], className)} {...props} />;
}
