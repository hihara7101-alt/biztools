import {
  FocusEvent,
  KeyboardEvent,
  RefObject,
  useId,
  useState,
} from "react";

type Props = {
  label: string;
  placeholder: string;
  value: number | "";
  onChange: (value: number | "") => void;
  inputRef?: RefObject<HTMLInputElement | null>;
  nextRef?: RefObject<HTMLInputElement | null>;
};

function formatValue(value: number | "") {
  return value === ""
    ? ""
    : value.toLocaleString("en-US", {
        maximumFractionDigits: 20,
      });
}

export default function NumberInput({
  label,
  placeholder,
  value,
  onChange,
  inputRef,
  nextRef,
}: Props) {
  const inputId = useId();
  const [focused, setFocused] = useState(false);
  const [draft, setDraft] = useState<{
    text: string;
    numericValue: number | "";
  } | null>(null);

  const displayValue =
    focused && draft !== null && draft.numericValue === value
      ? draft.text
      : formatValue(value);

  function handleKeyDown(
    e: KeyboardEvent<HTMLInputElement>
  ) {
    if (e.key === "Enter" && nextRef?.current) {
      e.preventDefault();
      nextRef.current.focus();
    }
  }

  function handleFocus(
    e: FocusEvent<HTMLInputElement>
  ) {
    setFocused(true);
    setDraft(null);
    e.target.select();
  }

  function handleBlur() {
    setFocused(false);
    setDraft(null);
  }

  return (
    <div
      style={{
        marginBottom: "22px",
      }}
    >
      <label
        htmlFor={inputId}
        style={{
          display: "block",
          marginBottom: "10px",
          fontWeight: 700,
          fontSize: "15px",
          color: "#111827",
        }}
      >
        {label}
      </label>

      <input
        id={inputId}
        ref={inputRef}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        placeholder={placeholder}
        value={displayValue}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        onChange={(e) => {
          const raw = e.target.value.replace(/,/g, "");

          if (!/^\d*\.?\d*$/.test(raw)) return;

          if (raw === "" || raw === ".") {
            setDraft({
              text: raw,
              numericValue: "",
            });
            onChange("");
            return;
          }

          const numericValue = Number(raw);

          if (!Number.isFinite(numericValue)) return;

          setDraft({
            text: raw,
            numericValue,
          });

          onChange(numericValue);
        }}
        style={{
          width: "100%",
          padding: "16px",
          borderRadius: "12px",

          border: focused
            ? "2px solid #2563EB"
            : "1px solid #D1D5DB",

          background: "#FFFFFF",

          fontSize: "17px",

          outline: "none",

          boxSizing: "border-box",

          transition: "all .15s ease",
        }}
      />
    </div>
  );
}
