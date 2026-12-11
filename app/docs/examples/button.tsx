import { useState } from "react";
import { Button, Inline } from "../../../design-system/components";

export default function ButtonExample() {
  const [saved, setSaved] = useState(false);

  return (
    <Inline>
      <Button onClick={() => setSaved(true)}>Save preferences</Button>
      <Button variant="secondary" onClick={() => setSaved(false)}>Reset</Button>
      <span role="status">{saved ? "Preferences saved." : ""}</span>
    </Inline>
  );
}
