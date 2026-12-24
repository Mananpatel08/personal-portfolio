import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";

// Temporary photo by Kampus Production, https://www.pexels.com/photo/8813535/
export function HobbyCard() {
  return (
    <Card className="flex min-h-44 p-1.5 sm:min-h-[15rem] sm:p-2">
      <div className="relative flex flex-1 items-end overflow-hidden rounded-lg p-1.5 sm:p-3">
        <Image
          src="/football-placeholder.jpg"
          alt="Children playing football on a grassy field"
          fill
          sizes="(min-width: 1024px) 300px, 50vw"
          className="object-cover object-[68%_center]"
        />
        <Pill tone="light" className="relative text-ink max-[360px]:text-[11px] max-sm:gap-1 max-sm:px-2 max-sm:leading-tight max-sm:whitespace-normal" icon={<span aria-hidden="true">⚽</span>}>
          I love teaching football
        </Pill>
      </div>
    </Card>
  );
}
