import React, { forwardRef, useId } from "react";
import clsx from "clsx";

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    /**
     * "outside" puts the label above the field, to sit with Input and Select.
     * "floating" rests it inside and lifts it onto the border, to sit with
     * FloatingLabelInput. Floating needs a white surface behind the field.
     */
    labelVariant?: "outside" | "floating";
    labelClassName?: string;
    error?: string;
    helperText?: string;
    wrapperClassName?: string;
  };

/** White down to just past the border, so any field fill shows below it. */
const NOTCH =
  "bg-[linear-gradient(to_bottom,white_calc(50%+3px),transparent_0)]";

/** Grows with its content, up to a limit, where the browser supports it. */
const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      labelVariant = "outside",
      labelClassName,
      error,
      helperText,
      wrapperClassName,
      className,
      placeholder,
      id,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const messageId = `${textareaId}-message`;
    const message = error || helperText;
    const floating = labelVariant === "floating" && Boolean(label);

    const labelContent = (
      <>
        {label}
        {props.required ? (
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
        ) : null}
      </>
    );

    return (
      <div className={clsx("w-full", wrapperClassName)}>
        {label && !floating ? (
          <label
            htmlFor={textareaId}
            className={clsx(
              "mb-1 block pl-2 text-[0.8125rem] font-medium text-ink-500",
              labelClassName,
            )}
          >
            {labelContent}
          </label>
        ) : null}

        <div className="relative">
          <textarea
            {...props}
            ref={ref}
            id={textareaId}
            // :placeholder-shown needs a placeholder to be present at all times.
            placeholder={placeholder ?? (floating ? " " : undefined)}
            aria-invalid={error ? true : undefined}
            aria-describedby={
              clsx(describedBy, message && messageId) || undefined
            }
            className={clsx(
              "peer block max-h-56 min-h-24 w-full resize-none rounded-[0.6rem] border px-4 py-2.5 text-base leading-relaxed transition-[border-color,box-shadow,background-color] duration-300 field-sizing-content [scrollbar-width:thin] sm:text-sm sm:leading-relaxed",
              "focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500",
              "disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-ink-500",
              floating
                ? "placeholder:text-transparent focus:placeholder:text-gray-500"
                : "placeholder:text-gray-500",
              error
                ? "border-red-400 bg-red-50 text-red-900"
                : "border-gray-400/70 bg-gray-50 text-ink-900",
              className,
            )}
          />

          {floating ? (
            <label
              htmlFor={textareaId}
              className={clsx(
                "pointer-events-none absolute left-2.5 top-0 max-w-[calc(100%-1.25rem)] origin-left -translate-y-1/2 scale-[0.85] truncate px-1 text-base leading-5 sm:text-sm sm:leading-5",
                NOTCH,
                "transition-all duration-150 ease-out motion-reduce:transition-none",
                // Rests on the first line of the empty field
                "peer-placeholder-shown:top-[1.45rem] peer-placeholder-shown:scale-100 peer-placeholder-shown:bg-none",
                "peer-focus:top-0 peer-focus:scale-[0.85] peer-focus:bg-[linear-gradient(to_bottom,white_calc(50%+3px),transparent_0)]",
                error
                  ? "text-red-600"
                  : "text-ink-500 peer-focus:text-primary-500",
                labelClassName,
              )}
            >
              {labelContent}
            </label>
          ) : null}
        </div>

        {message ? (
          <p
            id={messageId}
            className={clsx(
              "mt-1.5 pl-2 text-xs",
              error ? "font-medium text-red-600" : "text-ink-500",
            )}
          >
            {message}
          </p>
        ) : null}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Textarea;
