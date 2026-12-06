export function SectionTitle({
  command,
  title,
  id,
}: {
  command: string;
  title: string;
  id?: string;
}) {
  return (
    <div id={id} className="mb-4 rtl:text-right">
      <code className="text-[10px] text-green">{command}</code>
      <h2 className="mt-1 mb-4 text-2xl leading-tight">{title}</h2>
    </div>
  );
}
