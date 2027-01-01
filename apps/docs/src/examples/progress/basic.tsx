import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function BasicExample() {
  const [files, setFiles] = useState(3);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex justify-between text-sm">
        <span id="upload">Uploading photos</span>
        <span>{files} of 8</span>
      </div>
      <Progress aria-labelledby="upload" value={files} max={8} />
      <Button className="self-start" onClick={() => setFiles(files === 8 ? 0 : files + 1)}>
        {files === 8 ? "Start again" : "Upload one more"}
      </Button>
    </div>
  );
}
