import { useState } from "react";
import { Table, type TableProps } from "../../../design-system/components";

const projects = [
  { id: "aurora", name: "Aurora", issues: 12 },
  { id: "orbit", name: "Orbit", issues: 3 },
  { id: "signal", name: "Signal", issues: 8 },
];

type Project = (typeof projects)[number];

export default function TableExample() {
  const [sort, setSort] = useState<TableProps<Project>["sort"]>();

  return (
    <Table
      caption="Open issues by project"
      rows={projects}
      rowKey={(row) => row.id}
      columns={[
        { key: "name", header: "Project", cell: (row) => row.name },
        {
          key: "issues",
          header: "Open issues",
          align: "end",
          cell: (row) => row.issues,
          sortValue: (row) => row.issues,
        },
      ]}
      sort={sort}
      onSortChange={setSort}
    />
  );
}
