export default function Card({ children, variant = 'default', className = '', ...props }) {
  const variants = {
    default: 'card',
    elevated: 'card-elevated'
  };

  return (
    <div className={`${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
}