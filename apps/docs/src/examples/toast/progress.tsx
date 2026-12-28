import { Button, showToast } from "loadoutui";

async function exportTasks() {
  showToast({ id: "export", title: "Exporting 240 tasks", timeout: 0 });
  // Create the file here.
  await new Promise((resolve) => setTimeout(resolve, 2000));
  showToast({ id: "export", type: "success", title: "Export finished" });
}

export default function ProgressExample() {
  return <Button onClick={exportTasks}>Export</Button>;
}
