import { CopyButton } from "@/components/ui/CopyButton";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { IconPackage } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function PackageCard({ className }: { className?: string }) {
  return (
    <Card className={cn("flex flex-col p-3 min-[512px]:p-3.5 sm:p-5", className)}>
      <div>
        <Pill className="min-[360px]:max-[512px]:px-2" icon={<IconPackage />}>Python package</Pill>
      </div>

      <div className="mt-4 flex-1 min-[512px]:mt-6">
        <h2 className="text-h4-semibold text-ink min-[360px]:max-[512px]:text-[17px]">mssql2mysql</h2>
        <p className="mt-2 text-body-sm-regular text-ink-soft">
          Migrates SQL Server to MySQL from a single YAML file.
        </p>
      </div>

      <div className="well mt-5 flex items-center gap-1 p-2 min-[360px]:max-[512px]:mt-3 min-[360px]:max-[512px]:p-1">
        <span aria-hidden="true" className="font-mono text-caption-sm-regular text-accent min-[360px]:max-[512px]:hidden">
          $
        </span>
        <code className="flex-1 font-mono text-caption-sm-regular text-ink">
          pip install mssql2mysql
        </code>
        <CopyButton value="pip install mssql2mysql" label="Copy installation command" />
      </div>

      <div className="mt-4">
        <ArrowLink href="https://pypi.org/project/mssql2mysql/" external>
          View on PyPI
        </ArrowLink>
      </div>
    </Card>
  );
}
