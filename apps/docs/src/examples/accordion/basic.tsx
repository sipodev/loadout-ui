import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    question: "Can I change my plan later?",
    answer: "Yes. The new price starts with your next invoice.",
  },
  { question: "Do you offer refunds?", answer: "Yes, within 30 days of every payment." },
  { question: "Can I add my team?", answer: "Yes, the team plan has room for 20 people." },
];

export default function BasicExample() {
  return (
    <Accordion>
      {questions.map(({ question, answer }) => (
        <AccordionItem key={question} value={question}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionPanel>{answer}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
