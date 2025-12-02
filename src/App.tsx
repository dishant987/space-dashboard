import { useState, useEffect } from "react";
import { LaunchesTable } from "./components/launches-table";
import { LaunchModal } from "./components/launch-modal";
import { FilterDropdown } from "./components/filter-dropdown";
import { DateRangePicker } from "./components/date-range-picker";
import { LoadingState } from "./components/loading-state";
import { EmptyState } from "./components/empty-state";
import { Pagination } from "./components/pagination";
import { ThemeToggle } from "./components/theme-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import {
  RocketIcon as SpaceXRocket,
  Filter,
  RotateCcw,
  TrendingUp,
  Calendar,
  MapPin,
} from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Button } from "./components/ui/button";
import axios from "axios";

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

export interface Rocket {
  id: string;
  name: string;
  type: string;
  company: string;
  country: string;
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

const ITEMS_PER_PAGE = 10;

export default function App() {
  const [launches, setLaunches] = useState<Launch[]>([]);
  const [rockets, setRockets] = useState<Record<string, Rocket>>({});
  const [launchpads, setLaunchpads] = useState<Record<string, Launchpad>>({});
  const [payloads, setPayloads] = useState<Record<string, Payload>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedLaunch, setSelectedLaunch] = useState<Launch | null>(null);
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchData();
  }, []);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, dateRange]);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch launches
      const launchesResponse = await axios.get(
        "https://api.spacexdata.com/v4/launches"
      );
      const launchesData = launchesResponse.data;

      // Fetch rockets
      const rocketsResponse = await axios.get(
        "https://api.spacexdata.com/v4/rockets"
      );
      const rocketsData = rocketsResponse.data;
      const rocketsMap = rocketsData.reduce(
        (acc: Record<string, Rocket>, rocket: Rocket) => {
          acc[rocket.id] = rocket;
          return acc;
        },
        {}
      );

      // Fetch launchpads
      const launchpadsResponse = await axios.get(
        "https://api.spacexdata.com/v4/launchpads"
      );
      const launchpadsData = launchpadsResponse.data;
      const launchpadsMap = launchpadsData.reduce(
        (acc: Record<string, Launchpad>, launchpad: Launchpad) => {
          acc[launchpad.id] = launchpad;
          return acc;
        },
        {}
      );

      // Fetch payloads
      const payloadsResponse = await axios.get(
        "https://api.spacexdata.com/v4/payloads"
      );
      const payloadsData = payloadsResponse.data;
      const payloadsMap = payloadsData.reduce(
        (acc: Record<string, Payload>, payload: Payload) => {
          acc[payload.id] = payload;
          return acc;
        },
        {}
      );

      setLaunches(launchesData);
      setRockets(rocketsMap);
      setLaunchpads(launchpadsMap);
      setPayloads(payloadsMap);
    } catch (err) {
      setError("Failed to fetch SpaceX data");
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredLaunches = launches
    .filter((launch) => {
      const launchDate = new Date(launch.date_utc);

      // Filter by status
      if (filter === "upcoming" && !launch.upcoming) return false;
      if (filter === "past" && launch.upcoming) return false;

      // Filter by date range
      if (dateRange?.from && launchDate < dateRange.from) return false;
      if (dateRange?.to && launchDate > dateRange.to) return false;

      return true;
    })
    .sort(
      (a, b) => new Date(b.date_utc).getTime() - new Date(a.date_utc).getTime()
    );

  // Calculate statistics
  const stats = {
    total: filteredLaunches.length,
    successful: filteredLaunches.filter((l) => l.success === true).length,
    failed: filteredLaunches.filter((l) => l.success === false).length,
    upcoming: filteredLaunches.filter((l) => l.upcoming).length,
  };

  // Pagination logic
  const totalPages = Math.ceil(filteredLaunches.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedLaunches = filteredLaunches.slice(startIndex, endIndex);

  const clearFilters = () => {
    setFilter("all");
    setDateRange(undefined);
    setCurrentPage(1);
  };

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-destructive text-xl mb-2">Error</div>
              <div className="text-muted-foreground mb-4">{error}</div>
              <Button onClick={fetchData}>Try Again</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-6 lg:py-8 max-w-7xl">
        {/* Header with SpaceX Logo and Theme Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 border-b  pb-4">
          <div className="text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start mb-2">
              <div className="relative mr-3">
                <SpaceXRocket className="h-8 w-8 text-primary animate-pulse" />
                <div className="absolute inset-0 h-8 w-8 text-primary/20 animate-ping" />
              </div>
              <img src="/Logo.png" alt="Logo" className="mx-auto sm:mx-0" />
            </div>
            <p className="text-muted-foreground text-sm sm:text-base">
              Mission Control Dashboard
            </p>
          </div>
          <ThemeToggle />
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8">
          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Total Launches
              </CardTitle>
              <SpaceXRocket className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-foreground">
                {stats.total}
              </div>
              <p className="text-xs text-muted-foreground mt-1">All missions</p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Successful 
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-green-600">
                {stats.successful}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats.total > 0
                  ? Math.round((stats.successful / stats.total) * 100)
                  : 0}
                % success rate
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Failed
              </CardTitle>
              <div className="h-4 w-4 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                <div className="h-2 w-2 rounded-full bg-red-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-red-600">
                {stats.failed}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Mission failures 
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground">
                Upcoming
              </CardTitle>
              <Calendar className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-yellow-600">
                {stats.upcoming}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Scheduled missions
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-sm border-0 bg-card/50 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center text-base sm:text-lg">
              <Filter className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-primary" />
              Mission Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap justify-between items-center gap-4">
              {/* Left Side Filters */}
              <div className="flex flex-wrap gap-4 flex-1 min-w-[250px]">
                <div className="min-w-[300px]">
                  <FilterDropdown
                    label="Launch Status"
                    value={filter}
                    onChange={setFilter}
                    options={[
                      { value: "all", label: "All Launches" },
                      { value: "upcoming", label: "Upcoming" },
                      { value: "past", label: "Past Launches" },
                    ]}
                  />
                </div>
                <div className="min-w-[300px]">
                  <DateRangePicker
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                  />
                </div>
              </div>

              {/* Right Side Button */}
              <div className="min-w-[200px] flex justify-end">
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="hover:bg-muted/50 mt-8 transition-colors bg-transparent w-full sm:w-auto"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        {filteredLaunches.length > 0 && (
          <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1}-
              {Math.min(endIndex, filteredLaunches.length)} of{" "}
              {filteredLaunches.length} launches
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span>Real-time SpaceX data</span>
            </div>
          </div>
        )}

        {/* Content */}
        {filteredLaunches.length === 0 ? (
          <EmptyState filter={filter} />
        ) : (
          <>
            <LaunchesTable
              launches={paginatedLaunches}
              rockets={rockets}
              launchpads={launchpads}
              payloads={payloads}
              onLaunchClick={setSelectedLaunch}
              startIndex={startIndex}
            />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex  justify-end">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </>
        )}

        {/* Modal */}
        {selectedLaunch && (
          <LaunchModal
            launch={selectedLaunch}
            rocket={rockets[selectedLaunch.rocket]}
            launchpad={launchpads[selectedLaunch.launchpad]}
            payloads={selectedLaunch.payloads
              .map((id) => payloads[id])
              .filter(Boolean)}
            onClose={() => setSelectedLaunch(null)}
          />
        )}
      </div>
    </div>
  );
}
