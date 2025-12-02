import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import {
  ExternalLink,
  Calendar,
  Rocket as RocketIcon,
  Target,
  Globe,
  Play,
} from "lucide-react";
import type { Rocket } from "../App";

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

interface LaunchModalProps {
  launch: Launch;
  rocket: Rocket;
  launchpad: Launchpad;
  payloads: Payload[];
  onClose: () => void;
}

export function LaunchModal({
  launch,
  rocket,
  payloads,
  onClose,
}: LaunchModalProps) {
  console.log("Launch details:", launch);
  const getStatusBadge = () => {
    if (launch.upcoming) {
      return (
        <Badge className="bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300 hover:bg-yellow-100 border-yellow-200 dark:border-yellow-800">
          Upcoming
        </Badge>
      );
    }
    if (launch.success === true) {
      return (
        <Badge className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300 hover:bg-green-100 border-green-200 dark:border-green-800">
          Success
        </Badge>
      );
    }
    if (launch.success === false) {
      return (
        <Badge className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300 hover:bg-red-100 border-red-200 dark:border-red-800">
          Failed
        </Badge>
      );
    }
    return <Badge variant="secondary">Unknown</Badge>;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const formattedDate = date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const formattedTime = date
      .toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
      .replace(/:/g, ":"); // optional, just clarity

    return `${formattedDate} ${formattedTime}`;
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-sm border-border/50">
        <DialogHeader className="flex flex-row items-start justify-between space-y-0 pb-6">
          <div className="flex items-start space-x-4 flex-1">
            {launch.links.patch.large && (
              <div className="relative w-20 h-20 flex-shrink-0">
                <img
                  src={launch.links.patch.large || "/placeholder.svg"}
                  alt={`${launch.name} patch`}
                  className="w-full h-full object-cover rounded-xl ring-2 ring-border/20 shadow-lg"
                />
              </div>
            )}
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold mb-3 text-foreground">
                {launch.name}
              </DialogTitle>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <div className="flex items-center text-sm text-muted-foreground">
                  <RocketIcon className="h-4 w-4 mr-1" />
                  {rocket.name || "Unknown Rocket"}
                </div>
                {getStatusBadge()}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-2" />
                {formatDate(launch.date_utc)}
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Links */}
          {(launch.links.webcast || launch.links.wikipedia) && (
            <>
              <div className="flex flex-wrap gap-3">
                {launch.links.webcast && (
                  <Button
                    variant="default"
                    asChild
                    className="bg-primary hover:bg-primary/90"
                  >
                    <a
                      href={launch.links.webcast}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Watch Launch
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </a>
                  </Button>
                )}
                {launch.links.wikipedia && (
                  <Button
                    variant="outline"
                    asChild
                    className="hover:bg-muted/50 bg-transparent"
                  >
                    <a
                      href={launch.links.wikipedia}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Globe className="h-4 w-4 mr-2" />
                      Wikipedia
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </a>
                  </Button>
                )}
              </div>
            </>
          )}

          {/* Description */}
          {launch.details && (
            <Card className="border-0 bg-muted/20 backdrop-blur-sm">
              <CardContent className="pt-6">
                <p className="text-foreground leading-relaxed mb-4">
                  {launch.details}
                </p>
                {launch.links.wikipedia && (
                  <Button
                    variant="link"
                    className="p-0 h-auto text-primary hover:text-primary/80"
                    asChild
                  >
                    <a
                      href={launch.links.wikipedia}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Globe className="h-3 w-3 mr-1" />
                      Read more on Wikipedia
                      <ExternalLink className="h-3 w-3 ml-1" />
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>
          )}

          {/* Launch Details */}
          <div className=" gap-6">
            {/* Mission Details */}
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 mr-3">
                    <RocketIcon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Mission Details
                  </h3>
                </div>
                <div className="space-y-4">
                  <DetailRow
                    label="Flight Number"
                    value={`#${launch.flight_number}`}
                  />
                  <DetailRow label="Mission Name" value={launch.name} />
                  <DetailRow
                    label="Rocket Type"
                    value={rocket.type || "Unknown"}
                  />
                  <DetailRow
                    label="Rocket Name"
                    value={rocket.name || "Unknown"}
                  />
                  <DetailRow
                    label="Manufacturer"
                    value={rocket.company || "Unknown"}
                  />
                  <DetailRow
                    label="Nationality"
                    value={rocket.country || "Unknown"}
                  />
                  <DetailRow
                    label="Launch Date"
                    value={formatDate(launch.date_utc)}
                  />
                  {payloads.length > 0 && (
                    <>
                      <DetailRow
                        label="Payload Type"
                        value={payloads[0].type}
                      />
                      <DetailRow
                        label="Target Orbit"
                        value={payloads[0].orbit}
                      />
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payloads */}
          {payloads.length > 0 && (
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <div className="p-2 rounded-lg bg-purple-500/10 mr-3">
                    <Target className="h-5 w-5 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Payloads
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {payloads.map((payload) => (
                    <div
                      key={payload.id}
                      className="border border-border/50 rounded-lg p-4 bg-background/30 backdrop-blur-sm"
                    >
                      <h4 className="font-semibold mb-3 text-foreground">
                        {payload.name}
                      </h4>
                      <div className="text-sm space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Type:</span>
                          <span className="text-foreground font-medium">
                            {payload.type}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Orbit:</span>
                          <span className="text-foreground font-medium">
                            {payload.orbit}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-border/30 last:border-b-0">
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
      <span className="text-sm text-right font-semibold text-foreground max-w-[60%] truncate">
        {value}
      </span>
    </div>
  );
}
