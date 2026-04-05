const StatCard = ({ title, value, subtitle, accent }) => {
  return (
    <div
      className="bg-white/90 backdrop-blur-xl rounded-2xl p-6
      shadow-[0_20px_40px_rgba(0,0,0,0.25)]
      hover:scale-[1.02] transition-all duration-300"
    >
      <p className="text-sm text-slate-500">{title}</p>
      <h2 className="text-3xl font-semibold text-slate-800 mt-2">
        {value}
      </h2>
      <p className={`text-sm mt-2 ${accent}`}>
        {subtitle}
      </p>
    </div>
  );
};

export default StatCard;
