import "./buttons.css";

const VARIANT_CLASS = {
  primary: "primary-btn",
  secondary: "secondary-btn",
  danger: "danger-btn",
  icon: "icon-btn",
  google: "google-button",
};

export default function Button({
  variant = "primary",
  className = "",
  type = "button",
  children,
  ...rest
}) {
  const variantClass = VARIANT_CLASS[variant] || VARIANT_CLASS.primary;
  return (
    <button type={type} className={`${variantClass} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}
