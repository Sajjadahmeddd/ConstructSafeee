import { Building2 } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b border-border bg-card px-6 py-4">
      <div className="flex items-center gap-3">
        <Building2 className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold text-foreground">Indoor Tracking System</h1>
          <p className="text-sm text-muted-foreground">Construction Site Monitoring</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
