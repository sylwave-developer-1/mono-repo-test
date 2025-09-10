import { Check } from "lucide-react";

function Checkbox({ checked, disabled = false }) {
  return (
    <div 
      className={`w-5 h-5 rounded-2xl border flex items-center justify-center
        ${checked 
          ? 'bg-emerald-500 border-emerald-500' 
          : disabled 
            ? 'bg-gray-100 border-gray-300' 
            : 'bg-white border-neutral-200'
        }
      `}
    >
      {checked && (
        <Check size={14} strokeWidth={2.5} className="text-white" />
      )}
    </div>
  );
}

export default Checkbox;