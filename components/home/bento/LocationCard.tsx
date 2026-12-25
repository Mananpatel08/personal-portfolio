import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { IconPin } from "@/components/ui/icons";
import { profile } from "@/lib/data/profile";
import { cn } from "@/lib/utils";

export function LocationCard({ className }: { className?: string }) {
  const { city, region, country } = profile.location;

  return (
    <Card className={cn("flex min-h-44 p-1.5 sm:min-h-[15rem] sm:p-2", className)}>
      <div className="relative grid flex-1 place-items-center overflow-hidden isolate rounded-lg">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[url('/ahmedabad.webp')] bg-cover bg-center dark:invert-[.93] dark:sepia-20"
        />
        <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3">
          <Pill icon={<IconPin />} tone="light">Based in</Pill>
        </div>

        <div className="text-center text-ink-soft">
          <h2 className="text-[clamp(1.0625rem,5vw,1.75rem)] font-medium tracking-tight sm:text-h2-medium">{city}</h2>
          <p className="mt-1 text-body-2xs-regular">{region}, {country}</p>
        </div>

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
      </div>
    </Card>
  );
}
