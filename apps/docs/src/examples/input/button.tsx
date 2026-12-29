import { useState } from "react";
import { Field, IconButton, Input } from "loadoutui";
import { Eye, EyeOff, Lock } from "lucide-react";

export default function ButtonExample() {
  const [visible, setVisible] = useState(false);

  return (
    <Field label="Password" className="w-full max-w-sm">
      <Input
        type={visible ? "text" : "password"}
        autoComplete="current-password"
        start={<Lock />}
        end={
          <IconButton
            size="sm"
            variant="ghost"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <EyeOff /> : <Eye />}
          </IconButton>
        }
      />
    </Field>
  );
}
