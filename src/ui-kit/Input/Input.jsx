import './Input.css';

export const Input = ({ label, placeholder, value, onChange, type = 'text', required = false }) => {
  return (
    <div className="ui-input-group">
      {label && <label className="ui-input-label">{label}</label>}
      <input
        className="ui-input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
};
