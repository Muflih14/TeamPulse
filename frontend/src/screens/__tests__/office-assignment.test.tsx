import { render, screen } from "@testing-library/react";
import { OfficeAssignmentsScreen } from "@/screens/office-assignment";
import { mockCrudForm, mockResource } from "@/test-utils/mock-hooks";

jest.mock("@/hooks", () => ({
  useResource: jest.fn(),
  useCrudForm: jest.fn(),
}));

import { useCrudForm, useResource } from "@/hooks";

const useResourceMock = useResource as jest.Mock;
const useCrudFormMock = useCrudForm as jest.Mock;

describe("OfficeAssignmentsScreen", () => {
  beforeEach(() => {
    useResourceMock.mockReturnValue(mockResource());
    useCrudFormMock.mockReturnValue(mockCrudForm());
  });

  it("renders the office assignments page chrome", () => {
    render(<OfficeAssignmentsScreen />);

    expect(
      screen.getByRole("heading", { name: "Office assignments" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Assign staff to offices and mark primary workplace."),
    ).toBeInTheDocument();
  });
});
