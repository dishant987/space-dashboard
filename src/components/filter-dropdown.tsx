import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"

interface FilterOption {
  value: string
  label: string
}

interface FilterDropdownProps {
  label: string
  value: string
  onChange: (value: any) => void
  options: FilterOption[]
}

export function FilterDropdown({ label, value, onChange, options }: FilterDropdownProps) {
  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full bg-background/50 border-border/50 hover:bg-background/80 transition-colors">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="bg-popover/95 backdrop-blur-sm border-border/50">
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value} className="hover:bg-muted/50">
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
