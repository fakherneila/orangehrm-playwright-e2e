import { APIRequestContext, expect } from "@playwright/test";
import { EmployeeData } from "../utils/dataFactory";

export interface CreatedEmployee extends EmployeeData {
  empNumber: number;
}

export interface CreatedUser {
  id: number;
  username: string;
  password: string;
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

  // userRoleId : 2 = ESS (confirmé par le probe). Le rôle Admin n'a pas été vérifié.
  async createUser(empNumber: number, enabled = true): Promise<CreatedUser> {
    const username = `qa${Date.now().toString(36)}${Math.floor(Math.random() * 100)}`;
    const password = "Qa@12345678";
    const res = await this.request.post("/web/index.php/api/v2/admin/users", {
      data: { username, password, status: enabled, userRoleId: 2, empNumber },
    });
    expect(
      res.ok(),
      `create user via API (status ${res.status()})`,
    ).toBeTruthy();

    const body = await res.json();
    return { id: body.data.id, username, password, empNumber };
  }

  async deleteUsers(ids: number[]) {
    const res = await this.request.delete("/web/index.php/api/v2/admin/users", {
      data: { ids },
    });
    expect(
      res.ok(),
      `delete users via API (status ${res.status()})`,
    ).toBeTruthy();
  }
  // Retourne la réponse brute, sans assertion : sert aux tests négatifs
  async createEmployeeRaw(employee: EmployeeData, employeeId: string) {
    return this.request.post("/web/index.php/api/v2/pim/employees", {
      data: {
        firstName: employee.firstName,
        middleName: "",
        lastName: employee.lastName,
        empPicture: null,
        employeeId,
      },
    });
  }
  
}
