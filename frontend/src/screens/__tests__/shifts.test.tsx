import { render, screen } from "@testing-library/react";
import { ShiftsScreen } from "@/screens/shifts";
import { mockCrudForm, mockResource } from "@/test-utils/mock-hooks";

jest.mock("@/hooks", () => ({
  useResource: jest.fn(),
  useCrudForm: jest.fn(),
}));

import { useCrudForm, useResource } from "@/hooks";

const useResourceMock = useResource as jest.Mock;
const useCrudFormMock = useCrudForm as jest.Mock;

describe("ShiftsScreen", () => {
  beforeEach(() => {
    useResourceMock.mockReturnValue(mockResource());
    useCrudFormMock.mockReturnValue(mockCrudForm());
  });

  it("renders the shifts page chrome", () => {
    render(<ShiftsScreen />);

    expect(
      screen.getByRole("heading", { name: "Shifts" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Define reusable shift templates for daily staff assignment.",
      ),
    ).toBeInTheDocument();
  });
});
