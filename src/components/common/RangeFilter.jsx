import React from 'react';

/** True when both bounds are set and the minimum is above the maximum. */
export const isRangeInvalid = (minValue, maxValue) =>
  minValue !== '' && maxValue !== '' && Number(minValue) > Number(maxValue);

/**
 * Min/max number inputs for a price or budget filter.
 * Shows a hint when the minimum is above the maximum.
 */
export const RangeFilter = ({ label, idPrefix, minValue, maxValue, onMinChange, onMaxChange }) => {
  const isInvalid = isRangeInvalid(minValue, maxValue);
  const inputClass = `input input-sm input-bordered w-full pl-7 rounded-xl text-xs bg-base-200/50 focus:bg-base-100 ${
    isInvalid ? 'input-error' : ''
  }`;

  return (
    <fieldset className="flex flex-col gap-1">
      <legend className="text-[11px] font-bold uppercase tracking-wide text-base-content/60 mb-1">{label}</legend>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-base-content/40">$</span>
          <input
            id={`${idPrefix}-min`}
            type="number"
            inputMode="decimal"
            min="0"
            step="1"
            value={minValue}
            onChange={(e) => onMinChange(e.target.value)}
            placeholder="Min"
            aria-label={`Minimum ${label.toLowerCase()}`}
            aria-invalid={isInvalid}
            className={inputClass}
          />
        </div>
        <span className="text-base-content/40 text-xs" aria-hidden="true">to</span>
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-base-content/40">$</span>
          <input
            id={`${idPrefix}-max`}
            type="number"
            inputMode="decimal"
            min="0"
            step="1"
            value={maxValue}
            onChange={(e) => onMaxChange(e.target.value)}
            placeholder="Max"
            aria-label={`Maximum ${label.toLowerCase()}`}
            aria-invalid={isInvalid}
            className={inputClass}
          />
        </div>
      </div>
      {isInvalid && (
        <p className="text-[11px] text-error" role="alert">
          Minimum can't be higher than maximum.
        </p>
      )}
    </fieldset>
  );
};
