import { useLayoutEffect, useReducer, useRef, type ComponentProps } from "react";
import PostPropertyInput from "../components/PostPropertyInput";
import { formatAmountDisplay, sanitizeAmountRaw } from "../utils/postPropertyAmount";

type PostPropertyAmountInputProps = Omit<
  ComponentProps<typeof PostPropertyInput>,
  "type" | "value" | "onChange"
> & {
  value: string;
  onChange: (value: string) => void;
};

const countSignificantChars = (text: string): number =>
  text.replace(/,/g, "").length;

const findCaretPosition = (formatted: string, significantCount: number) => {
  let seen = 0;
  for (let index = 0; index < formatted.length; index += 1) {
    if (seen === significantCount) {
      return index;
    }
    if (formatted[index] !== ",") {
      seen += 1;
    }
  }
  return formatted.length;
};

export default function PostPropertyAmountInput({
  value,
  onChange,
  ...props
}: PostPropertyAmountInputProps) {
  const pendingCaretRef = useRef<number | null>(null);
  const [renderTick, forceRender] = useReducer((tick: number) => tick + 1, 0);
  const displayValue = formatAmountDisplay(value);

  useLayoutEffect(() => {
    const caret = pendingCaretRef.current;
    if (caret === null) {
      return;
    }
    pendingCaretRef.current = null;
    const input = document.getElementById(props.id) as HTMLInputElement | null;
    input?.setSelectionRange(caret, caret);
  }, [displayValue, renderTick, props.id]);

  const handleChange = (nextValue: string) => {
    const input = document.getElementById(props.id) as HTMLInputElement | null;
    const caretInTyped = input?.selectionStart ?? nextValue.length;
    const significantBeforeCaret = countSignificantChars(
      nextValue.slice(0, caretInTyped),
    );
    const sanitized = sanitizeAmountRaw(nextValue);

    pendingCaretRef.current = findCaretPosition(
      formatAmountDisplay(sanitized),
      Math.min(significantBeforeCaret, sanitized.length),
    );
    onChange(sanitized);
    forceRender();
  };

  return (
    <PostPropertyInput
      {...props}
      type="text"
      inputMode="decimal"
      autoComplete="off"
      value={displayValue}
      onChange={handleChange}
    />
  );
}
