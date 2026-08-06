import { Link } from "react-router-dom";
import { Tv } from "lucide-react";
import { InfoModal } from "@/components/info-modal";

export function Header() {
  return (
    <header className="flex flex-col items-center space-y-2 mb-6">
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex items-center">
            <Tv className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center">
            Episode Ratings Heat Map
          </h1>
        </Link>
        <InfoModal />
      </div>
    </header>
  );
}
