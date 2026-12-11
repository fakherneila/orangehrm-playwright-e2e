export interface EmployeeData {
  firstName: string;
  lastName: string;
}

export function buildEmployee(): EmployeeData {
  const uniqueId = `${Date.now().toString(36).slice(-5)}${Math.floor(
    Math.random() * 1000,
  )}`;

  return {
    firstName: `QA${uniqueId}`,
    lastName: "TestEmployee",
  };
}
