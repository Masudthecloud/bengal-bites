interface KPICardProps {
  label: string;
  value: number;
  prefix?: string;
}

export default function KPICard({ label, value, prefix }: KPICardProps) {
  return (
    <div className="bg-white rounded shadow p-4 text-center">
      <div className="text-sm text-gray-500 mb-2">{label}</div>
      <div className="text-2xl font-bold">{prefix}{value}</div>
    </div>
  );
}
