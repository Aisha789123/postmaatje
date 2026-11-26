export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.q} className="panel group">
          <summary className="cursor-pointer list-none text-lg font-bold text-primary marker:hidden">
            <span className="flex items-start justify-between gap-4">
              {item.q}
              <span aria-hidden="true" className="text-2xl leading-none group-open:rotate-45">
                +
              </span>
            </span>
          </summary>
          <p className="mt-3 text-lg">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
