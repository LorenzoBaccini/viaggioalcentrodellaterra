import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

type BaseProps = {
  variant?: Variant
  children: React.ReactNode
}

type ButtonAsButton = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type ButtonAsAnchor = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type ButtonProps = ButtonAsButton | ButtonAsAnchor

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-amber-warm text-cream hover:bg-rust border border-transparent',
  secondary:
    'bg-transparent text-gold border border-gold hover:bg-gold/10',
  ghost:
    'bg-transparent text-cream hover:text-gold border border-transparent',
}

export const Button = ({ variant = 'primary', children, ...props }: ButtonProps) => {
  const classes = `inline-block font-heading font-bold tracking-wide uppercase px-6 sm:px-8 py-3 text-xs sm:text-sm transition-colors duration-300 cursor-pointer text-center ${variantClasses[variant]}`

  if ('href' in props && props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsAnchor
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonAsButton)}>
      {children}
    </button>
  )
}
