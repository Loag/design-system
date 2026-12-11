import { useState } from "react";
import { Button, Stack, TextField } from "../../../design-system/components";

export default function TextFieldExample() {
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      const name = new FormData(event.currentTarget).get("name");
      const valid = typeof name === "string" && name.trim().length >= 2;
      setError(valid ? "" : "Enter at least two characters.");
      setSaved(valid);
    }}>
      <Stack>
        <TextField
          label="Display name"
          name="name"
          autoComplete="nickname"
          required
          description="This name appears on your profile."
          error={error}
          onChange={() => { setError(""); setSaved(false); }}
        />
        <div><Button type="submit">Save profile</Button></div>
        <span role="status">{saved ? "Profile saved." : ""}</span>
      </Stack>
    </form>
  );
}
