import { Button, Tooltip } from "loadoutui";

export default function IconButtonExample() {
  return (
    <Tooltip content="Add a task">
      <Button aria-label="Add a task" className="w-10 px-0">
        <svg
          viewBox="0 0 16 16"
          className="size-4"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M8 2v12M2 8h12" />
        </svg>
      </Button>
    </Tooltip>
  );
}
