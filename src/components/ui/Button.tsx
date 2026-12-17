import type { ComponentProps } from "react";

type Variant = "primary" | "outline";

type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
};

const variants: Record<Variant, string> = {
  primary: "bg-sky-600 text-white hover:bg-sky-700",
  outline: "border border-sky-600 text-sky-600 hover:bg-sky-50",
};

export const Button = ({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={`rounded-full px-6 py-2 text-sm font-medium transition ${variants[variant]} ${className}`}
    {...props}
  />
);