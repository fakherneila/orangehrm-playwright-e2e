import { APIRequestContext, expect } from "@playwright/test";
import { EmployeeData } from "../utils/dataFactory";

export interface CreatedEmployee extends EmployeeData {
  empNumber: number;
}

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async createEmployee(employee: EmployeeData): Promise<CreatedEmployee> {
    const res = await this.request.post("/web/index.php/api/v2/pim/employees", {
      data: {
        firstName: employee.firstName,
        middleName: "",
        lastName: employee.lastName,
        empPicture: null,
      },
    });
    expect(
      res.ok(),
      `create employee via API (status ${res.status()})`,
    ).toBeTruthy();

    const body = await res.json();
    return { ...employee, empNumber: body.data.empNumber };
  }

  async deleteEmployees(empNumbers: number[]) {
    const res = await this.request.delete(
      "/web/index.php/api/v2/pim/employees",
      {
        data: { ids: empNumbers },
      },
    );
    expect(
      res.ok(),
      `delete employees via API (status ${res.status()})`,
    ).toBeTruthy();
  }
}
