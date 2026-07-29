export default function Button({ variant = 'primary', full, children, ...rest }) {
  const className = ['btn', `btn-${variant}`, full ? 'btn-full' : ''].filter(Boolean).join(' ');
  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  );
}
