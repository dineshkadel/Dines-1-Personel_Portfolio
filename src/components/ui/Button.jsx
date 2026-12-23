import { Link } from 'react-router-dom';

const Button = ({ variant = 'primary', children, icon, href, to, className = '' }) => {
  const baseStyles = "hero-btn inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all duration-200 cursor-pointer";
  
  const variants = {
    primary: "bg-sky text-white hover:opacity-90",
    outline: "bg-transparent border border-sky text-text hover:bg-sky/10"
  };
  
  if (to) {
    return (
      <Link to={to} className={`${baseStyles} ${variants[variant]} ${className}`}>
        {icon && <i className={`fas ${icon}`}></i>}
        {children}
      </Link>
    );
  }
  
  const Tag = href ? 'a' : 'button';
  
  return (
    <Tag href={href} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {icon && <i className={`fas ${icon}`}></i>}
      {children}
    </Tag>
  );
};

export default Button;