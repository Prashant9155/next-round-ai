import { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  title: string;
  variant?: ButtonVariant;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const variantStyles = {
  primary: "bg-blue-600 hover:bg-blue-700 text-white",
  secondary: "bg-gray-700 hover:bg-gray-800 text-white",
};

const Button = ({
  title,
  variant = "primary",
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`rounded-lg px-5 py-3 font-semibold transition ${variantStyles[variant]}`}
      {...props}
    >
      {title}
    </button>
  );
};

export default Button;