import { Tab, Tabs, TabsList, TabsPanel } from "@/components/ui/tabs";

export default function BasicExample() {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList aria-label="Project">
        <Tab value="overview">Overview</Tab>
        <Tab value="members">Members</Tab>
        <Tab value="billing" disabled>
          Billing
        </Tab>
      </TabsList>
      <TabsPanel value="overview">12 open tasks. The new home page is due on 14 January.</TabsPanel>
      <TabsPanel value="members">Ada, Grace and Alan are working on this.</TabsPanel>
      <TabsPanel value="billing">Paid monthly.</TabsPanel>
    </Tabs>
  );
}
