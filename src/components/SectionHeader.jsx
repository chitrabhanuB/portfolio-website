export default function SectionHeader({ index, title, subtitle }) {
  return (
    <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.38em] text-cyan-300/80">Section {index}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      </div>
      <p className="max-w-xl text-slate-400 sm:text-right">{subtitle}</p>
    </div>
  );
}
