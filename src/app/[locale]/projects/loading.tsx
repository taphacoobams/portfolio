export default function Loading() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center pt-24" role="status" aria-live="polite">
      <span className="block h-px w-40 origin-left animate-pulse bg-signal" />
      <span className="sr-only">Chargement · Loading</span>
    </div>
  );
}
