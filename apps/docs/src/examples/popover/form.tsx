import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function FormExample() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Filters</PopoverTrigger>
      <PopoverContent align="start" className="flex w-56 flex-col gap-3">
        <PopoverTitle>Show</PopoverTitle>
        <Checkbox defaultChecked>Open tasks</Checkbox>
        <Checkbox>Finished tasks</Checkbox>
        <PopoverClose render={<Button size="sm" />}>Done</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
