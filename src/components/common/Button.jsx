function Button({ children, variant = 'primary', as = 'button', className = '', ...rest }) {
  const Component = as;

  return (
    <Component className={`btn btn-${variant} ${className}`.trim()} {...rest}>
      {children}
    </Component>
  );
}

export default Button;
