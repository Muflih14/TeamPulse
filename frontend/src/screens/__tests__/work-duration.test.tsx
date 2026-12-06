import { render, screen } from "@testing-library/react";
import { WorkDurationsScreen } from "@/screens/work-duration";
import { mockCrudForm, mockResource } from "@/test-utils/mock-hooks";

jest.mock("@/hooks", () => ({
  useResource: jest.fn(),
  useCrudForm: jest.fn(),
}));

import { useCrudForm, useResource } from "@/hooks";

const useResourceMock = useResource as jest.Mock;
const useCrudFormMock = useCrudForm as jest.Mock;

describe("WorkDurationsScreen", () => {
  beforeEach(() => {
    useResourceMock.mockReturnValue(mockResource());
    useCrudFormMock.mockReturnValue(mockCrudForm());
  });

  it("renders the work duration page chrome", () => {
    render(<WorkDurationsScreen />);

    expect(
      screen.getByRole("heading", { name: "Work duration" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Track how many hours each staff member worked per day.",
      ),
    ).toBeInTheDocument();
  });
});
