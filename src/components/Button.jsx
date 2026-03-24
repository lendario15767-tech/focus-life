import './Button.css'

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  className = '',
  ...props
}) => (
  <button
    className={`btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''} ${className}`}
    disabled={disabled}
    {...props}
  >
    {children}
  </button>
)

export const IconButton = ({ icon: Icon, size = 'md', ...props }) => (
  <button className={`icon-btn icon-btn-${size}`} {...props}>
    <Icon />
  </button>
)
