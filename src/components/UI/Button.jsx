import { cn } from "../../lib/cn";

const variants = {
  primary:
    "text-white bg-primary border-primary hover:bg-primary-700 hover:border-primary-700",

  secondary:
    "text-secondary bg-white border-secondary hover:bg-primary hover:text-white",

  destructive:
    "text-white bg-danger-600 border-danger-600 hover:bg-danger-700 hover:border-danger-700",

  ghost: "text-primary border-transparent hover:bg-accent"
};

const Button = ({
  type = "primary",
  value,
  width,
  className,
  htmlType = "button",
  ...props
}) => {
  return (
    <button
      type={htmlType}
      className={cn(
        "p-3 text-sm border-2 transition-all rounded-md",
        variants[type] ?? variants.primary,
        width,
        className
      )}
      {...props}
    >
      {value}
    </button>
  );
};

export default Button;
