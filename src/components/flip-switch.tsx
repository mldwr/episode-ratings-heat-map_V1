import { Switch } from "@/components/ui/switch";

interface FlipSwitchProps {
  isFlipped: boolean;
  onFlipChange: (flipped: boolean) => void;
}

export function FlipSwitch({ isFlipped, onFlipChange }: FlipSwitchProps) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <span className="text-xs sm:text-sm whitespace-nowrap">Flip</span>
      <Switch
        checked={isFlipped}
        onCheckedChange={onFlipChange}
        className="bg-gray-200 data-[state=checked]:bg-blue-600"
      />
    </div>
  );
}
