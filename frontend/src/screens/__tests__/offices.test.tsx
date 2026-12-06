import { render, screen } from "@testing-library/react";
import { OfficesScreen } from "@/screens/offices";
import { mockCrudForm, mockResource } from "@/test-utils/mock-hooks";

jest.mock("@/hooks", () => ({
  useResource: jest.fn(),
  useCrudForm: jest.fn(),
}));

import { useCrudForm, useResource } from "@/hooks";

const useResourceMock = useResource as jest.Mock;
const useCrudFormMock = useCrudForm as jest.Mock;

describe("OfficesScreen", () => {
  beforeEach(() => {
    useResourceMock.mockReturnValue(mockResource());
    useCrudFormMock.mockReturnValue(mockCrudForm());
  });

  it("renders the offices page chrome", () => {
    render(<OfficesScreen />);

    expect(
      screen.getByRole("heading", { name: "Offices" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Create and maintain office locations used for staff assignment.",
      ),
    ).toBeInTheDocument();
  });
});
