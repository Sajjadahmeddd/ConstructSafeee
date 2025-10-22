import { Building2, HardHat, UserX, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <header className="border-b border-border bg-card px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Building2 className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Indoor Tracking System</h1>
            <p className="text-sm text-muted-foreground">Construction Site Monitoring</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {!isHomePage && (
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <Building2 className="h-4 w-4" />
              Indoor Tracking
            </Button>
          )}
          
          <Button
            variant="outline"
            onClick={() => window.open('http://127.0.0.1:5000/', '_blank')}
            className="flex items-center gap-2"
          >
            <HardHat className="h-4 w-4" />
            Hard Hat Detection
          </Button>
          
          <Button
            variant="outline"
            onClick={() => window.open('http://localhost:8000', '_blank')}
            className="flex items-center gap-2"
          >
            <UserX className="h-4 w-4" />
            Fall Detection
          </Button>
          
          <Button
            variant={location.pathname === "/fire-detection" ? "default" : "outline"}
            onClick={() => navigate("/fire-detection")}
            className="flex items-center gap-2"
          >
            <Flame className="h-4 w-4" />
            Fire Detection
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
