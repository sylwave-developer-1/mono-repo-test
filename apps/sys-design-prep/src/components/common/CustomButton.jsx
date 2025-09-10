import React from "react";
import * as LucideIcons from "lucide-react";

function CustomButton({
  title,
  iconName,
  loading = false,
  disabled = false,
  onClick,
  className = "",
}) {
  const LucideIcon = iconName ? LucideIcons[iconName] : null;

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2.5 rounded-2xl  hover:from-emerald-600 hover:to-teal-700 transition disabled:bg-opacity-60 disabled:cursor-not-allowed text-base font-medium flex items-center justify-center ${className}`}
    >
      <>
        {loading ? (
          <span className="flex items-center justify-center">
            <span className="animate-spin rounded-full size-5 border-2 border-t-0  border-white mr-2" />
          </span>
        ) : (
          LucideIcon && <LucideIcon className="size-5" />
        )}
        {title}
      </>
    </button>
  );
}

export default CustomButton;
