export const FormField = ({ label, children }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-semibold text-slate-700">{label}</label>
    {children}
  </div>
);

export const Input = ({ ...props }) => (
  <input
    {...props}
    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 outline-none transition-all text-sm placeholder:text-slate-400"
  />
);

export const Select = ({ children, ...props }) => (
  <select
    {...props}
    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 outline-none transition-all text-sm bg-white"
  >
    {children}
  </select>
);

export const SubmitButton = ({ children }) => (
  <button
    type="submit"
    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl shadow-lg shadow-emerald-200 transition-all active:scale-[0.98] text-sm"
  >
    {children}
  </button>
);
