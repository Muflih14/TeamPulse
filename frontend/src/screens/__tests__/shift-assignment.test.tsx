import { render, screen } from "@testing-library/react";
import { ShiftAssignmentsScreen } from "@/screens/shift-assignment";
import { mockCrudForm, mockResource } from "@/test-utils/mock-hooks";

jest.mock("@/hooks", () => ({
  useResource: jest.fn(),
  useCrudForm: jest.fn(),
}));

import { useCrudForm, useResource } from "@/hooks";

const useResourceMock = useResource as jest.Mock;
const useCrudFormMock = useCrudForm as jest.Mock;

describe("ShiftAssignmentsScreen", () => {
  beforeEach(() => {
    useResourceMock.mockReturnValue(mockResource());
    useCrudFormMock.mockReturnValue(mockCrudForm());
  });

  it("renders the shift assignments page chrome", () => {
    render(<ShiftAssignmentsScreen />);

    expect(
      screen.getByRole("heading", { name: "Shift assignments" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Assign staff members to shifts for specific days."),
    ).toBeInTheDocument();
  });
});
