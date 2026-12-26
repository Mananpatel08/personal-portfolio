export function MapCredits() {
  return (
    <details className="absolute right-1 bottom-1 text-ink-soft">
      <summary
        aria-label="Map credits"
        className="grid size-8 cursor-pointer list-none place-items-center rounded-full bg-surface/90 hover:text-ink [&::-webkit-details-marker]:hidden"
      >
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
          <circle cx="8" cy="8" r="6.5" />
          <path d="M8 7v4M8 4.5V6" />
        </svg>
      </summary>
      <div className="absolute right-0 bottom-9 flex w-36 max-w-[calc(50vw-3rem)] sm:right-9 sm:bottom-0 flex-col rounded-lg bg-surface p-2 text-body-2xs-regular shadow-card [&_a:hover]:underline">
        <a href="https://openfreemap.org/">OpenFreeMap</a>
        <a href="https://openmaptiles.org/">© OpenMapTiles</a>
        <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>
      </div>
    </details>
  );
}
