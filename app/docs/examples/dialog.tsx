import { useState } from "react";
import { Button, Dialog } from "../../../design-system/components";

export default function DialogExample() {
  const [open, setOpen] = useState(false);
  const [archived, setArchived] = useState(false);

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Archive project
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Archive project?"
        description="You can restore this project from the archive."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => {
              setArchived(true);
              setOpen(false);
            }}>
              Archive
            </Button>
          </>
        }
      >
        <p>Archived projects no longer appear in your active projects.</p>
      </Dialog>
      <p role="status">{archived ? "Project archived." : ""}</p>
    </>
  );
}
