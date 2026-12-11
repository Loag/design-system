import ButtonExample from "./examples/button";
import buttonSource from "./examples/button.tsx?raw";
import TextFieldExample from "./examples/text-field";
import textFieldSource from "./examples/text-field.tsx?raw";
import DialogExample from "./examples/dialog";
import dialogSource from "./examples/dialog.tsx?raw";
import TableExample from "./examples/table";
import tableSource from "./examples/table.tsx?raw";

export function packageExample(source: string) {
  return `"use client";\n\n${source.replace("../../../design-system/components", "@loag/design-system").trim()}`;
}

export const componentDocs = [
  {
    slug: "button",
    name: "Button",
    category: "Actions",
    description: "Trigger an action, submit a form, or show that an operation is in progress.",
    Example: ButtonExample,
    source: buttonSource,
    props: [
      ["variant", "primary (default), secondary, neutral, danger, or text."],
      ["type", "Defaults to button. Set type to submit for a form submit action."],
      ["loading, loadingLabel", "Blocks activation, retains focus, and shows the loading label."],
      ["disabled", "Uses native button disabling."],
    ],
    notes: [
      "Give buttons a clear action label. Use a link when the destination is another page.",
      "Announce the outcome of an asynchronous action in the surrounding UI. This example uses a status region.",
    ],
  },
  {
    slug: "text-field",
    name: "TextField",
    category: "Forms",
    description: "Collect one line of input with a visible label and optional help or error text.",
    Example: TextFieldExample,
    source: textFieldSource,
    props: [
      ["label", "Required visible label associated with the input."],
      ["description", "Optional instructions linked to the input."],
      ["error", "Marks the input invalid and links it to the error message."],
      ["name, type, required, autoComplete", "Native input props. Set name to include the value in form data."],
    ],
    notes: [
      "The browser handles native constraints such as required and type. Your app supplies business validation and the error message.",
      "Try submitting a single character to see the custom validation message.",
    ],
  },
  {
    slug: "dialog",
    name: "Dialog",
    category: "Disclosure & overlays",
    description: "Ask for a decision or present focused content in a modal.",
    Example: DialogExample,
    source: dialogSource,
    props: [
      ["open, onOpenChange", "Control visibility in the parent component."],
      ["title, description", "Set the accessible name and optional description."],
      ["footer", "Place confirmation and cancellation actions after the content."],
      ["initialFocusRef", "Focus a specific element on open. The default is the dialog title."],
      ["closeOnOutsideClick", "Enable dismissal from the backdrop. Defaults to false."],
    ],
    notes: [
      "Escape requests closure through onOpenChange. The browser keeps focus within the modal, and the component restores focus to the opener on close.",
      "Keep a clear cancel or close action available. The application owns any data changes triggered by confirmation.",
    ],
  },
  {
    slug: "table",
    name: "Table",
    category: "Data display",
    description: "Render structured rows with a caption, custom cells, and optional sorting.",
    Example: TableExample,
    source: tableSource,
    props: [
      ["caption", "Names the table and its scroll region."],
      ["rows, rowKey", "Provide the records and a stable, unique key for each row."],
      ["columns", "Each column defines a key, header, and cell renderer. Add sortValue to make a column sortable."],
      ["sort, onSortChange", "Control the active sort. Sorting uses numeric comparison or locale string comparison."],
      ["emptyMessage", "Text displayed when there are zero rows."],
    ],
    notes: [
      "Sortable headers are buttons. The active header exposes its direction through aria-sort.",
      "Click Open issues to sort the example. The application supplies pagination or server data when needed.",
    ],
  },
];
