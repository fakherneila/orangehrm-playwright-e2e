import { request } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

const BASE_URL = process.env.BASE_URL ?? "https://opensource-demo.orangehrmlive.com";
const APPLY = process.argv.includes("--delete");
const FIRST_NAME = /^QA[a-z0-9]+$/;
const LAST_NAME = "TestEmployee";
const PAGE_SIZE = 50;

interface Employee {
  empNumber: number;
  firstName: string;
  lastName: string;
}

async function main() {
  // Requires .auth/admin.json: run any Playwright test once to generate it
  const api = await request.newContext({ baseURL: BASE_URL, storageState: ".auth/admin.json" });

  const candidates: Employee[] = [];
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const res = await api.get(
      `/web/index.php/api/v2/pim/employees?nameOrId=QA&includeEmployees=onlyCurrent&limit=${PAGE_SIZE}&offset=${offset}`,
    );
    if (!res.ok()) throw new Error(`List failed: ${res.status()} ${await res.text()}`);
    const page = (await res.json()).data as Employee[];
    candidates.push(...page);
    if (page.length < PAGE_SIZE) break;
  }

  const targets = candidates.filter(
    (e) => FIRST_NAME.test(e.firstName) && e.lastName === LAST_NAME,
  );
  console.log(`Found ${candidates.length} matches for "QA", ${targets.length} are test leftovers.`);
  targets.forEach((e) => console.log(`  ${e.empNumber}  ${e.firstName} ${e.lastName}`));

  if (!APPLY) {
    console.log("Dry run. Re-run with --delete to remove them.");
    await api.dispose();
    return;
  }

  for (let i = 0; i < targets.length; i += 20) {
    const ids = targets.slice(i, i + 20).map((e) => e.empNumber);
    const res = await api.delete("/web/index.php/api/v2/pim/employees", { data: { ids } });
    console.log(`Delete ${ids.length}: ${res.status()}${res.ok() ? "" : " " + (await res.text())}`);
  }
  await api.dispose();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
