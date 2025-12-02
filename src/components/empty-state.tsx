import { Card, CardContent } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Rocket, Calendar, AlertCircle } from "lucide-react"

interface EmptyStateProps {
  filter: "all" | "upcoming" | "past"
}

export function EmptyState({ filter }: EmptyStateProps) {
  const getEmptyStateContent = () => {
    switch (filter) {
      case "upcoming":
        return {
          icon: Calendar,
          title: "No Upcoming Launches",
          description: "There are currently no upcoming SpaceX launches scheduled for the selected date range.",
        }
      case "past":
        return {
          icon: Rocket,
          title: "No Past Launches",
          description: "No past launches found for the selected filters and date range.",
        }
      default:
        return {
          icon: AlertCircle,
          title: "No Launches Found",
          description: "No launches match your current filters and date range.",
        }
    }
  }

  const { icon: Icon, title, description } = getEmptyStateContent()

  return (
    <Card>
      <CardContent className="pt-12 pb-12">
        <div className="text-center">
          <Icon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">{title}</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">{description}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Refresh Data
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
