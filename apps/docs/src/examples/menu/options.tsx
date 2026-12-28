import { useState } from "react";
import { Button, Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuTrigger } from "loadoutui";

const columns = ["Owner", "Due date", "Status"];

export default function OptionsExample() {
  const [shown, setShown] = useState(["Owner", "Status"]);

  return (
    <>
      <Menu>
        <MenuTrigger render={<Button variant="secondary" />}>View</MenuTrigger>
        <MenuContent>
          <MenuGroup label="Columns">
            {columns.map((column) => (
              <MenuCheckboxItem
                key={column}
                checked={shown.includes(column)}
                onCheckedChange={(checked) =>
                  setShown(columns.filter((c) => (c === column ? checked : shown.includes(c))))
                }
              >
                {column}
              </MenuCheckboxItem>
            ))}
          </MenuGroup>
        </MenuContent>
      </Menu>
      <p>Showing: {shown.join(", ") || "nothing"}</p>
    </>
  );
}
