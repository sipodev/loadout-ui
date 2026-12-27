import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  FormSubmit,
  Input,
  Select,
  Textarea,
} from "loadoutui";
import { HookForm, HookFormField } from "loadoutui/hook-form";
import { useForm } from "react-hook-form";

import { type Game, type GameDetails, gameSchema, platforms, statuses } from "./games";

interface GameDialogProps {
  open: boolean;
  onClose: () => void;
  /** The game to edit. Leave it out to add one. */
  game?: Game | undefined;
  /** Titles that are already on the list. */
  otherTitles: string[];
  onSave: (details: GameDetails) => void;
}

export function GameDialog({ open, onClose, game, ...formProps }: GameDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent>
        <DialogTitle>{game ? "Edit game" : "Add a game"}</DialogTitle>
        <GameForm game={game} {...formProps} />
      </DialogContent>
    </Dialog>
  );
}

function GameForm({ game, otherTitles, onSave }: Omit<GameDialogProps, "open" | "onClose">) {
  const form = useForm<GameDetails>({
    resolver: zodResolver(gameSchema),
    defaultValues: game ?? { title: "", status: "next", notes: "", coop: false },
  });
  const { control } = form;

  function save(details: GameDetails) {
    const title = details.title.toLowerCase();
    if (otherTitles.some((other) => other.toLowerCase() === title)) {
      form.setError("title", { message: "This game is already on your list." });
      form.setFocus("title");
      return;
    }
    onSave(details);
  }

  return (
    <HookForm form={form} onSubmit={save} className="mt-4">
      <HookFormField control={control} name="title" label="Title">
        {(field) => <Input {...field} autoComplete="off" />}
      </HookFormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <HookFormField control={control} name="platform" label="Platform">
          {({ value, onChange, ref }) => (
            <Select
              items={platforms}
              placeholder="Pick one"
              value={value ?? null}
              onValueChange={onChange}
              ref={ref}
            />
          )}
        </HookFormField>
        <HookFormField control={control} name="status" label="List">
          {({ value, onChange, ref }) => (
            <Select items={statuses} value={value} onValueChange={onChange} ref={ref} />
          )}
        </HookFormField>
      </div>
      <HookFormField
        control={control}
        name="notes"
        label="Notes"
        description="Optional. For example where you left off."
      >
        {(field) => <Textarea {...field} />}
      </HookFormField>
      <HookFormField control={control} name="coop">
        {({ value, onChange, ref }) => (
          <Checkbox checked={value} onCheckedChange={onChange} ref={ref}>
            I play this with someone
          </Checkbox>
        )}
      </HookFormField>
      <DialogFooter className="mt-2">
        <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
        <FormSubmit>{game ? "Save changes" : "Add game"}</FormSubmit>
      </DialogFooter>
    </HookForm>
  );
}

export function RemoveDialog({
  open,
  title,
  onClose,
  onRemove,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  onRemove: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent>
        <DialogTitle>Remove this game?</DialogTitle>
        <DialogDescription>
          {title} and its notes will be removed from your list. This can't be undone.
        </DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
          <Button variant="destructive" onClick={onRemove}>
            Remove game
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
