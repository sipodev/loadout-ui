import {
  Button,
  Menu,
  MenuContent,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuTrigger,
  showToast,
} from "loadoutui";

export default function BasicExample() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" />}>Project actions</MenuTrigger>
      <MenuContent>
        <MenuItem onClick={() => showToast({ title: "Project duplicated" })}>Duplicate</MenuItem>
        <MenuItem disabled>Move to folder</MenuItem>
        <MenuLinkItem href="https://base-ui.com">Read the guide</MenuLinkItem>
        <MenuSeparator />
        <MenuItem destructive onClick={() => showToast({ title: "Project deleted" })}>
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
