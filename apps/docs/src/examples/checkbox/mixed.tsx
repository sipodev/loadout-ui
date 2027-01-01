import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

const files = ["Budget", "Schedule", "Contract"];

export default function MixedExample() {
  const [picked, setPicked] = useState(["Budget"]);

  return (
    <div className="flex flex-col gap-2">
      <Checkbox
        checked={picked.length === files.length}
        indeterminate={picked.length > 0 && picked.length < files.length}
        onCheckedChange={(checked) => setPicked(checked ? files : [])}
      >
        All files
      </Checkbox>
      {files.map((file) => (
        <Checkbox
          key={file}
          className="ml-7"
          checked={picked.includes(file)}
          onCheckedChange={(checked) =>
            setPicked(checked ? [...picked, file] : picked.filter((other) => other !== file))
          }
        >
          {file}
        </Checkbox>
      ))}
    </div>
  );
}
