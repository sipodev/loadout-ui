import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Tag, Users } from "lucide-react";

export default function MultipleExample() {
  return (
    <Accordion multiple defaultValue={["label", "person"]}>
      <AccordionItem value="label">
        <AccordionTrigger>
          <Tag />
          Label
        </AccordionTrigger>
        <AccordionPanel className="flex flex-col gap-2">
          <Checkbox>Bug</Checkbox>
          <Checkbox>Idea</Checkbox>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="person">
        <AccordionTrigger>
          <Users />
          Person
        </AccordionTrigger>
        <AccordionPanel className="flex flex-col gap-2">
          <Checkbox>Ada</Checkbox>
          <Checkbox>Grace</Checkbox>
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
