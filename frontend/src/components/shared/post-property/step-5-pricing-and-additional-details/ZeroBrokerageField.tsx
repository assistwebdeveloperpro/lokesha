import PostPropertyFieldSection from "../components/PostPropertyFieldSection";
import { usePostPropertyReadOnly } from "../config/postPropertyReadOnly";
import {
  ZERO_BROKERAGE_OPTIONS,
  type ZeroBrokerageAnswer,
} from "../config/postPropertyForm.shared";
import { POST_PROPERTY_CHECKBOX_ROW } from "../config/postPropertyForm.styles";

export default function ZeroBrokerageField({
  value,
  onChange,
}: {
  value: ZeroBrokerageAnswer;
  onChange: (value: ZeroBrokerageAnswer) => void;
}) {
  const readOnly = usePostPropertyReadOnly();

  return (
    <PostPropertyFieldSection
      title="Zero Brokerage Deal"
      description="Is this property available without brokerage for the buyer/tenant?"
    >
      <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Zero Brokerage Deal">
        {ZERO_BROKERAGE_OPTIONS.map((option) => {
          const isSelected = value === option.value;

          return (
            <label
              key={option.value}
              className={`group w-full whitespace-nowrap sm:w-fit sm:max-w-full ${POST_PROPERTY_CHECKBOX_ROW} ${
                isSelected ? "border-sky-300 from-sky-50/60" : ""
              } ${readOnly ? "cursor-default" : ""}`}
            >
              <input
                type="radio"
                name="zeroBrokerage"
                value={option.value}
                checked={isSelected}
                disabled={readOnly}
                onChange={() => onChange(option.value)}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-slate-300 bg-white transition-colors group-hover:border-sky-400 peer-checked:border-sky-600 peer-focus-visible:ring-2 peer-focus-visible:ring-sky-500/30"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full bg-sky-600 transition-transform ${
                    isSelected ? "scale-100" : "scale-0"
                  }`}
                />
              </span>
              <span
                className={`text-sm ${
                  isSelected ? "font-semibold text-slate-900" : "font-medium text-slate-600"
                }`}
              >
                {option.label}
              </span>
            </label>
          );
        })}
      </div>
    </PostPropertyFieldSection>
  );
}
