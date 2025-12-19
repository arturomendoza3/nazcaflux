type ServiceCardProps = {
  title: string;
  description: string;
};

export default function ServiceCard({
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="rounded-xl border border-gray-800 bg-surface/80 p-6 backdrop-blur transition hover:border-primary hover:-translate-y-1 hover:shadow-xl">
      <h3 className="text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-3 text-gray-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
