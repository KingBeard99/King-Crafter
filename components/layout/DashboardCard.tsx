type DashboardCardProps = {
  title: string;
  value: string;
};

export default function DashboardCard({
  title,
  value,
}: DashboardCardProps) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-[#1E1E1E] p-6 shadow-md">
      <h2 className="text-sm uppercase tracking-wide text-gray-400">
        {title}
      </h2>

      <p className="mt-4 text-3xl font-bold text-yellow-400">
        {value}
      </p>
    </div>
  );
}