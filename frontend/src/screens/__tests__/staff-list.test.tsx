import { render, screen } from "@testing-library/react";
import { StaffScreen } from "@/screens/staff-list";
import { mockCrudForm, mockResource } from "@/test-utils/mock-hooks";

jest.mock("@/hooks", () => ({
  useResource: jest.fn(),
  useCrudForm: jest.fn(),
}));

import { useCrudForm, useResource } from "@/hooks";

const useResourceMock = useResource as jest.Mock;
const useCrudFormMock = useCrudForm as jest.Mock;

describe("StaffScreen", () => {
  beforeEach(() => {
    useResourceMock.mockReturnValue(mockResource());
    useCrudFormMock.mockReturnValue(mockCrudForm());
  });

  it("renders the staff page chrome", () => {
    render(<StaffScreen />);

    expect(screen.getByRole("heading", { name: "Staff" })).toBeInTheDocument();
    expect(
      screen.getByText("Register new staff, update profiles, and remove records."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Register staff" }),
    ).toBeInTheDocument();
  });
});
