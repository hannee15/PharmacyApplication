export const PageHeader = ({ icon, title, subtitle, count, children }) => {
  return (
    <div className="flex items-start justify-between mb-8">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl">
          {icon}
        </div>
        <div>
          <h1
            className="text-2xl font-bold text-slate-900"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            {title}
          </h1>
          <p className="text-sm text-slate-500">
            {subtitle}{" "}
            {count !== undefined && (
              <span className="ml-1 px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold">
                {count} records
              </span>
            )}
          </p>
        </div>
      </div>
      {children}
    </div>
  );
};
