import { Button } from "@/components/ui/button";
import { showToast } from "@/components/ui/toast";

export default function BasicExample() {
  return (
    <>
      <Button
        onClick={() =>
          showToast({
            type: "success",
            title: "Project saved",
            description: "Everyone on your team can see it now.",
          })
        }
      >
        Save project
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          showToast({
            type: "error",
            title: "The file wasn't uploaded",
            description: "It's larger than 10 MB. Make it smaller and try again.",
          })
        }
      >
        Upload file
      </Button>
    </>
  );
}
