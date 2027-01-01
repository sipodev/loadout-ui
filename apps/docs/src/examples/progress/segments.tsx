import { Progress } from "@/components/ui/progress";

export default function SegmentsExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex justify-between text-sm">
        <span id="health">Health</span>
        <span>74 of 120</span>
      </div>
      <Progress aria-labelledby="health" value={74} max={120} segments={12} />
    </div>
  );
}
