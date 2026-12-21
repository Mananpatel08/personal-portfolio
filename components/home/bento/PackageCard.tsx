import { CopyButton } from "@/components/ui/CopyButton";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { IconPackage } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function PackageCard({ className }: { className?: string }) {
  return (
    <Card className={cn("flex flex-col p-5", className)}>
      <div>
        <Pill icon={<IconPackage />}>Python package</Pill>
      </div>

      <div className="mt-6 flex-1">
        <h2 className="text-h4-semibold text-ink">mssql2mysql</h2>
        <p className="mt-2 text-body-sm-regular text-ink-soft">
          Migrates SQL Server to MySQL from a single YAML file.
        </p>
      </div>

      <div className="well mt-5 flex items-center gap-1 p-2">
        <span aria-hidden="true" className="font-mono text-caption-sm-regular text-accent">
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
