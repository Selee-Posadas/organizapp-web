import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 " + 
  "border-3 border-brutal-border rounded-brutal font-heading uppercase tracking-wider",

  {
    variants: {
      variant: {
        default: "bg-accent-primary text-brutal-text shadow-brutal active:translate-y-1 active:translate-x-1 active:shadow-none",
        secondary: "bg-accent-secondary text-brutal-text shadow-brutal active:translate-y-1 active:translate-x-1 active:shadow-none",
        tertiary: "bg-accent-tertiary text-brutal-text shadow-brutal active:translate-y-1 active:translate-x-1 active:shadow-none",
        quarter: "bg-accent-quarter text-brutal-text shadow-brutal active:translate-y-1 active:translate-x-1 active:shadow-none",
        destructive: "bg-accent-danger text-brutal-text shadow-brutal active:translate-y-1 active:translate-x-1 active:shadow-none",
        
        outline: "border-3 border-brutal-border bg-background hover:bg-surface shadow-brutal active:translate-y-1 active:translate-x-1 active:shadow-none",
        ghost: "border-none shadow-none hover:bg-surface active:translate-y-0",
        link: "border-none shadow-none text-primary underline-offset-4 hover:underline active:translate-y-0",
      },
      size: {
        default: "h-10 gap-2 px-4 rounded-brutal",
        xs: "h-8 gap-1 px-2 text-xs",
        sm: "h-9 gap-1.5 px-3 text-sm rounded-brutal",
        lg: "h-12 gap-2.5 px-8 text-lg rounded-brutal", 
        icon: "size-10 w-10 rounded-brutal",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  isLoading?: boolean
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  isLoading = false,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 animate-spin" />
          <span>Cargando...</span>
        </>
      ) : (
        children
      )}
    </Comp>
  )
}

export { Button, buttonVariants }