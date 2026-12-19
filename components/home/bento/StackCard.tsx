import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { IconLayers } from "@/components/ui/icons";
import { stack } from "@/lib/data/stack";
import { cn } from "@/lib/utils";

export function StackCard({ className }: { className?: string }) {
  return (
    <Card className={cn("p-5", className)}>
      <Pill icon={<IconLayers />}>Tech stack</Pill>
      <dl className="mt-6 grid gap-6 sm:grid-cols-2">
        {stack.map(({ label, items, primary }) => (
          <div key={label} className="border-t border-line pt-3">
            <dt className="text-body-sm-semibold">{label}</dt>
            <dd className="mt-1 text-body-sm-regular text-ink-soft">
              {items.map((item, i) => (
                <span key={item}>
                  {i > 0 && " · "}
                  <span className={primary?.includes(item) ? "text-ink" : undefined}>{item}</span>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
