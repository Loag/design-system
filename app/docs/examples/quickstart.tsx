import { useState } from "react";
import { Button, DesignSystemProvider, Stack, TextField } from "../../../design-system/components";

export default function App() {
  const [saved, setSaved] = useState(false);

  return (
    <DesignSystemProvider theme="daylight">
      <form onSubmit={(event) => {
        event.preventDefault();
        setSaved(true);
      }}>
        <Stack>
          <TextField label="Email" name="email" type="email" required />
          <div><Button type="submit">Save preferences</Button></div>
          <span role="status">{saved ? "Preferences saved for this example." : ""}</span>
        </Stack>
      </form>
    </DesignSystemProvider>
  );
}
