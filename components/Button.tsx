import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export default function Button({
  variant = "primary",
  className = "",
  disabled,
  ...props
}: Props) {
  const base =
    "w-full rounded-full font-bold text-xs uppercase tracking-widest py-4 transition-all duration-150";

  const styles =
    variant === "primary"
      ? "bg-accent text-white disabled:opacity-30 disabled:cursor-not-allowed hover:brightness-110 active:scale-[0.99]"
      : "bg-white/10 text-white hover:bg-white/15";

  return (
    <button
      className={`${base} ${styles} ${className}`}
      disabled={disabled}
      {...props}
    />
  );
}
