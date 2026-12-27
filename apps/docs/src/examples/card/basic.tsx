import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "component-library";

export default function BasicExample() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Website redesign</CardTitle>
        <CardDescription>Updated 2 days ago</CardDescription>
      </CardHeader>
      <CardContent>12 open tasks and 3 people. The new home page is due on 14 January.</CardContent>
      <CardFooter>
        <Button variant="ghost">Settings</Button>
        <Button variant="secondary">Open project</Button>
      </CardFooter>
    </Card>
  );
}
