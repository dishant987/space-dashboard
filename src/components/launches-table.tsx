import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Eye, Calendar, MapPin, Rocket } from "lucide-react";

interface Launch {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
  upcoming: boolean;
  flight_number: number;
  rocket: string;
  launchpad: string;
  details: string | null;
  links: {
    patch: {
      small: string | null;
      large: string | null;
    };
    wikipedia: string | null;
    webcast: string | null;
  };
  payloads: string[];
}

interface Launchpad {
  id: string;
  name: string;
  full_name: string;
  locality: string;
  region: string;
}

interface Payload {
  id: string;
  name: string;
  type: string;
  orbit: string;
}

interface LaunchesTableProps {
  launches: Launch[];
  rockets: Record<string, any>;
  launchpads: Record<string, Launchpad>;
  payloads: Record<string, Payload>;
  onLaunchClick: (launch: Launch) => void;
  startIndex: number;
}

export function LaunchesTable({
  launches,
  rockets,
  launchpads,
  payloads,
  onLaunchClick,
  startIndex,
}: LaunchesTableProps) {
  const getStatusBadge = (launch: Launch) => {
    if (launch.upcoming) {
      return (
        <Badge
          variant="secondary"
          className="bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800"
        >
          Upcoming
        </Badge>
      );
    }
    if (launch.success === true) {
      return (
        <Badge
          variant="secondary"
          className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300 border-green-200 dark:border-green-800"
        >
          Success
        </Badge>
      );
    }
    if (launch.success === false) {
      return (
        <Badge
          variant="secondary"
          className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300 border-red-200 dark:border-red-800"
        >
          Failed
        </Badge>
      );
    }
    return (
      <Badge
        variant="secondary"
        className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300"
      >
        Unknown
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getOrbit = (launch: Launch) => {
    const payload = launch.payloads[0] ? payloads[launch.payloads[0]] : null;
    return payload?.orbit || "N/A";
  };

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden xl:block overflow-x-auto border border-border/50 rounded-lg shadow-sm bg-background/50 backdrop-blur-sm">
        <table className="w-full">
          <thead className="bg-muted/30 border-b border-border/50">
            <tr>
              <th className="px-4 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                No.
              </th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Launch Date
              </th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Location
              </th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Mission
              </th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Rocket
              </th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Orbit
              </th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {launches.map((launch, index) => (
              <tr
                key={launch.id}
                className="hover:bg-muted/20 cursor-pointer transition-all duration-200 group"
                onClick={() => onLaunchClick(launch)}
              >
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="text-sm font-mono font-medium text-muted-foreground">
                      #{String(startIndex + index + 1).padStart(3, "0")}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-foreground">
                    <Calendar className="h-3 w-3 mr-2 text-muted-foreground" />
                    {formatDate(launch.date_utc)}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center text-sm text-foreground">
                    <MapPin className="h-3 w-3 mr-2 text-muted-foreground" />
                    <div>
                      <div className="font-medium">
                        {launchpads[launch.launchpad]?.name || "Unknown"}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {launchpads[launch.launchpad]?.locality || "Unknown"}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center space-x-3">
                    {launch.links.patch.small && (
                      <div className="relative w-8 h-8 flex-shrink-0">
                        <img
                          src={launch.links.patch.small || "/placeholder.svg"}
                          alt={`${launch.name} patch`}
                          className="w-full h-full object-cover rounded-full ring-2 ring-border/20"
                        />
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        {launch.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Flight #{launch.flight_number}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-foreground">
                    <Rocket className="h-3 w-3 mr-2 text-muted-foreground" />
                    {rockets[launch.rocket]?.name || "Unknown"}
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-foreground">
                  {getOrbit(launch)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  {getStatusBadge(launch)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onLaunchClick(launch);
                      }}
                      className="hover:bg-primary/10 hover:text-primary"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile/Tablet Cards */}
      <div className="xl:hidden space-y-4 p-4">
        {launches.map((launch, index) => (
          <Card
            key={launch.id}
            className="p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-0 bg-background/50 backdrop-blur-sm hover:bg-background/80"
            onClick={() => onLaunchClick(launch)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                {launch.links.patch.small && (
                  <div className="relative w-10 h-10 flex-shrink-0">
                    <img
                      src={launch.links.patch.small || "/placeholder.svg"}
                      alt={`${launch.name} patch`}
                      className="w-full h-full object-cover rounded-full ring-2 ring-border/20"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-mono text-muted-foreground">
                      #{String(startIndex + index + 1).padStart(3, "0")}
                    </span>
                    <h3 className="font-semibold text-foreground truncate">
                      {launch.name}
                    </h3>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Flight #{launch.flight_number}
                  </div>
                </div>
              </div>
              {getStatusBadge(launch)}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center text-muted-foreground">
                <Calendar className="h-3 w-3 mr-2" />
                <span className="text-foreground">
                  {formatDate(launch.date_utc)}
                </span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <MapPin className="h-3 w-3 mr-2" />
                <span className="text-foreground truncate">
                  {launchpads[launch.launchpad]?.name || "Unknown"}
                </span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Rocket className="h-3 w-3 mr-2" />
                <span className="text-foreground">
                  {rockets[launch.rocket]?.name || "Unknown"}
                </span>
              </div>
              <div className="text-muted-foreground">
                <span className="font-medium">Orbit:</span>{" "}
                <span className="text-foreground">{getOrbit(launch)}</span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onLaunchClick(launch);
                }}
                className="flex-1 mr-2 hover:bg-primary/10 hover:text-primary hover:border-primary/20"
              >
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
