import { Card } from "@/components/ui/Card";
import { MapCredits } from "@/components/ui/MapCredits";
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

        <MapCredits />
      </div>
    </Card>
  );
}
