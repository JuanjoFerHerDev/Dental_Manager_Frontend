import './Input.css';

function Input({
    type = 'text',
    placeholder = '',
    value,
    onChange,
    name,
    disabled = false,
    required = false,
    maxLength
}) {
    return (
        <input
            className="input"
            type={type}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={disabled}
            required={required}
            maxLength={maxLength}
        />
    );
}

export default Input;