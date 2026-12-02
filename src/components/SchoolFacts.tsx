// Tables for class-wise students and board results, from the school's details.
import { classNameEn } from "../data/schools";
import { useSchool } from "../schoolContext";
import type { BoardResult } from "../types/school";
import { DataTable } from "./ui";

export function EnrolmentTable() {
  const rows = useSchool().enrolment ?? [];
  if (!rows.length) return null;
  const boys = rows.reduce((n, r) => n + r.boys, 0);
  const girls = rows.reduce((n, r) => n + r.girls, 0);
  return (
    <DataTable
      rows={rows}
      rowKey={(r) => String(r.cls)}
      columns={[
        { header: "Class", render: (r) => classNameEn(r.cls) },
        { header: "Boys", render: (r) => r.boys },
        { header: "Girls", render: (r) => r.girls },
        { header: "Total", render: (r) => <span className="font-medium">{r.boys + r.girls}</span> },
      ]}
      footer={
        <tr>
          <td className="px-3 py-2">Total</td>
          <td className="px-3 py-2">{boys}</td>
          <td className="px-3 py-2">{girls}</td>
          <td className="px-3 py-2">{boys + girls}</td>
        </tr>
      }
    />
  );
}

function passPercent(r: BoardResult): string {
  return `${((r.passed / r.registered) * 100).toFixed(2).replace(/\.?0+$/, "")}%`;
}

export function BoardResultsTables() {
  const rows = useSchool().boardResults ?? [];
  if (!rows.length) return null;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {(["10", "12"] as const).map((cls) => {
        const list = rows.filter((r) => r.cls === cls);
        if (!list.length) return null;
        return (
          <div key={cls}>
            <h3 className="mb-2 font-semibold text-brand-800">Class {cls}</h3>
            <DataTable
              rows={list}
              rowKey={(r) => r.year}
              columns={[
                { header: "Year", render: (r) => r.year },
                { header: "Registered", render: (r) => r.registered },
                { header: "Passed", render: (r) => r.passed },
                { header: "Pass %", render: (r) => <span className="font-medium">{passPercent(r)}</span> },
              ]}
            />
          </div>
        );
      })}
    </div>
  );
}
