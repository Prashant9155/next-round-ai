import { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  title: string;
  variant?: ButtonVariant;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantStyles = {
  primary:
    "bg-blue-600 hover:bg-blue-700 text-white",
  secondary:
    "bg-slate-700 hover:bg-slate-800 text-white",
};

const Button = ({
  title,
  variant = "primary",
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`w-full rounded-lg px-5 py-3 text-sm font-semibold transition sm:w-auto sm:text-base ${variantStyles[variant]} ${className || ""}`}
      {...props}
    >
      {title}
    </button>
  );
};

export default Button;