import { Tab, Tabs, TabsList, TabsPanel } from "@/components/ui/tabs";
import { Bell, CircleUser, Palette } from "lucide-react";

export default function IconsExample() {
  return (
    <Tabs defaultValue="account" className="w-full">
      <TabsList aria-label="Settings">
        <Tab value="account">
          <CircleUser />
          Account
        </Tab>
        <Tab value="appearance">
          <Palette />
          Appearance
        </Tab>
        <Tab value="notifications">
          <Bell />
          Notifications
        </Tab>
      </TabsList>
      <TabsPanel value="account">Signed in as ada@example.com.</TabsPanel>
      <TabsPanel value="appearance">Follows your device.</TabsPanel>
      <TabsPanel value="notifications">You get an email once a day.</TabsPanel>
    </Tabs>
  );
}
