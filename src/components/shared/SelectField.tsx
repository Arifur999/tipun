import { useId } from "react";

interface SelectFieldProps {
  label: string;
  name: string;
  /** What it says before something is picked */
  empty: string;
  options: { value: string; label: string }[];
  problem?: string | false;
}

/** One choice out of too many for buttons. */
export function SelectField({ label, name, empty, options, problem }: SelectFieldProps) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        name={name}
        className="input"
        defaultValue=""
        aria-invalid={problem ? true : undefined}
        aria-describedby={problem ? `${id}-note` : undefined}
      >
        <option value="">{empty}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {problem && (
        <span id={`${id}-note`} className="font-semibold">
          {problem}
        </span>
      )}
    </div>
  );
}
