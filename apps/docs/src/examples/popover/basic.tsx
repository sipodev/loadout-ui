import {
  Button,
  Input,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "loadoutui";

export default function BasicExample() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Share</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Share this project</PopoverTitle>
        <PopoverDescription>Anyone with the link can see it.</PopoverDescription>
        <Input
          aria-label="Link"
          readOnly
          defaultValue="https://example.com/p/website"
          className="mt-3"
        />
      </PopoverContent>
    </Popover>
  );
}
