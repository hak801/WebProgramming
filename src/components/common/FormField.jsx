import React, { memo } from 'react';

const FormField = memo(function FormField({
  as = 'input',
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  onValueChange,
  options = [],
  unit,
  helperText,
  inputRef,
  className = '',
  ...rest
}) {
  // 11.7 Input Null Value 방어: null/undefined가 전달되어도 제어 컴포넌트 상태 유지
  const safeValue = value ?? '';

  const handleChange = (event) => {
    if (onChange) onChange(event);
    if (onValueChange) onValueChange(event.target.value, event);
  };

  // 9.2 엘리먼트 변수 패턴을 활용한 입력 태그 다형성 처리
  let controlElement;
  if (as === 'select') {
    controlElement = (
      <select
        id={id}
        name={name}
        ref={inputRef}
        className="form-control"
        value={safeValue}
        onChange={handleChange}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    );
  } else if (as === 'textarea') {
    controlElement = (
      <textarea
        id={id}
        name={name}
        ref={inputRef}
        className="form-control form-textarea"
        value={safeValue}
        onChange={handleChange}
        {...rest}
      />
    );
  } else if (type === 'file') {
    // 11.5 File input 태그: 읽기 전용 비제어 엘리먼트이므로 value 속성을 주입하지 않음
    controlElement = (
      <input
        id={id}
        name={name}
        ref={inputRef}
        type="file"
        className="form-control form-file-control"
        onChange={onChange}
        {...rest}
      />
    );
  } else {
    controlElement = (
      <input
        id={id}
        name={name}
        ref={inputRef}
        type={type}
        className="form-control"
        value={safeValue}
        onChange={handleChange}
        {...rest}
      />
    );
  }

  return (
    <div className={['form-field', className].filter(Boolean).join(' ')}>
      {label && (
        <label className="form-label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="form-input-wrap">
        {controlElement}
        {unit && <span className="form-unit">{unit}</span>}
      </div>
      {helperText && <span className="form-helper">{helperText}</span>}
    </div>
  );
});

export default FormField;
