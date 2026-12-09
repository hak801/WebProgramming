import React, { memo } from 'react';

const CheckboxChipGroup = memo(function CheckboxChipGroup({
  label,
  options = [],
  selectedIds = [],
  onToggle,
  helperText,
}) {
  return (
    <fieldset className="form-fieldset">
      {label && <legend className="form-label">{label}</legend>}
      <div className="chip-group">
        {options.map((option) => {
          const isChecked = selectedIds.includes(option.id);
          return (
            <label
              key={option.id}
              className={`checkbox-chip ${isChecked ? 'checked' : ''}`}
            >
              <input
                type="checkbox"
                name={option.id}
                checked={isChecked}
                onChange={(event) => onToggle(option.id, event.target.checked)}
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
      {helperText && <span className="form-helper">{helperText}</span>}
    </fieldset>
  );
});

export default CheckboxChipGroup;
