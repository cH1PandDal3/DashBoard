import './Button.css';

export const Button = ({ children, variant = 'primary', onClick, type = 'button', disabled = false }) => {
  return (
    <button
      type={type}
      className={`ui-btn ui-btn--${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
