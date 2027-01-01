import { Switch } from "@/components/ui/switch";

export default function BasicExample() {
  return (
    <div className="flex flex-col gap-3">
      <Switch defaultChecked>Play sounds</Switch>
      <Switch>Show hints</Switch>
      <Switch disabled>Cloud saves</Switch>
    </div>
  );
}
