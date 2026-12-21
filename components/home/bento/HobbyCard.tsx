import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";

// Temporary photo by Kampus Production, https://www.pexels.com/photo/8813535/
export function HobbyCard() {
  return (
    <Card className="flex min-h-[15rem] p-2">
      <div className="relative flex flex-1 items-end overflow-hidden rounded-lg p-3">
        <Image
          src="/football-placeholder.jpg"
          alt="Children playing football on a grassy field"
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-[68%_center]"
        />
        <Pill tone="light" className="relative text-ink" icon={<span aria-hidden="true">⚽</span>}>
          I love teaching football
        </Pill>
      </div>
    </Card>
  );
}
