import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { IconPin } from "@/components/ui/icons";
import { LocalTime } from "@/components/ui/LocalTime";
import { profile } from "@/lib/data/profile";
import { cn } from "@/lib/utils";

export function LocationCard({ className }: { className?: string }) {
  const { city, region, country, offset } = profile.location;

  return (
    <Card className={cn("flex min-h-[15rem] p-2", className)}>
      <div className="relative grid flex-1 place-items-center overflow-hidden isolate rounded-lg">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[url('/ahmedabad.webp')] bg-cover bg-center dark:invert-[.93] dark:sepia-20"
        />
        <div className="absolute top-3 left-3">
          <Pill icon={<IconPin />} tone="light">Based in</Pill>
        </div>

        <div className="bg-radial from-surface via-surface/85 to-transparent px-4 py-6 text-center text-ink-soft">
          <h2 className="text-h2-medium">{city}</h2>
          <p className="mt-1 text-body-2xs-regular">{region}, {country}</p>
        </div>

        <p className="absolute bottom-9 rounded-full bg-surface/95 px-3 py-1 font-mono text-caption-sm-regular tabular-nums text-ink-soft">
          <LocalTime /> {offset}
        </p>
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-x-1 bg-surface/90 px-1 text-[10px] text-ink-soft [&_a:hover]:underline">
          <a href="https://openfreemap.org/">OpenFreeMap</a>
          <a href="https://openmaptiles.org/">© OpenMapTiles</a>
          <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>
        </div>
      </div>
    </Card>
  );
}
