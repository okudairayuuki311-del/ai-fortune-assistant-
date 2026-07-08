export function LoadingSpinner({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-2 text-primary-600 text-sm">
      <span className="inline-block h-4 w-4 rounded-full border-2 border-primary-300 border-t-primary-600 animate-spin" />
      {label && <span>{label}</span>}
    </div>
  );
}
