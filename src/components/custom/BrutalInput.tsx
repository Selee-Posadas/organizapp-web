import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: LucideIcon;
  containerClassName?: string;
  inputClassName?: string;
}

export const BrutalInput = (props: Props) => {
  const {
    label,
    error,
    icon: Icon,
    type,
    containerClassName,
    inputClassName,
    className,
    ...inputProps
  } = props;

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && isPasswordVisible ? "text" : type;

  return (
    <div className={cn("flex flex-col mb-3 w-full", containerClassName)}>
      {label && (
        <label className="font-heading text-brutal-text text-sm mb-1 uppercase tracking-wide md:text-xs">
          {label}
        </label>
      )}
      <div
        className={cn(
          "flex items-center bg-surface border-2 border-brutal-border rounded-brutal shadow-brutal px-3 transition-all focus-within:ring-2 focus-within:ring-accent-primary focus-within:ring-offset-0 focus-within:border-accent-primary",
          "overflow-hidden",
          error &&
            "border-accent-danger shadow-[2px_2px_0px_0px_var(--accent-danger)]",
        )}
      >
        {Icon && <Icon size={18} className="text-gray-500 mr-2 shrink-0" />}

        <input
          type={inputType}
          className={cn(
            "flex-1 py-2 bg-transparent text-brutal-text font-body text-base outline-none placeholder:text-gray-400",
            "w-0",
            inputClassName,
            className,
          )}
          {...inputProps}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            className="ml-2 p-1 hover:bg-gray-100 rounded-full transition-colors shrink-0"
          >
            {isPasswordVisible ? (
              <EyeOff size={20} className="text-gray-500" />
            ) : (
              <Eye size={20} className="text-gray-500" />
            )}
          </button>
        )}
      </div>
      {error && (
        <span className="text-accent-danger mt-2 font-heading text-sm animate-in fade-in slide-in-from-top-1">
          {error}
        </span>
      )}
    </div>
  );
};
