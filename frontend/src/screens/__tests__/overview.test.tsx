import { render, screen } from "@testing-library/react";
import { OverviewScreen } from "@/screens/overview";
import { mockResource } from "@/test-utils/mock-hooks";

jest.mock("next/link", () => {
  return function MockLink({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
  }) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  };
});

jest.mock("@/hooks", () => ({
  useResource: jest.fn(),
}));

import { useResource } from "@/hooks";

const useResourceMock = useResource as jest.Mock;

describe("OverviewScreen", () => {
  beforeEach(() => {
    useResourceMock.mockReturnValue(mockResource());
  });

  it("renders the overview heading and section links", () => {
    render(<OverviewScreen />);

    expect(
      screen.getByRole("heading", { name: "Staff overview" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Staff\b/i })).toHaveAttribute(
      "href",
      "/staff",
    );
    expect(screen.getByRole("link", { name: /^Offices\b/i })).toHaveAttribute(
      "href",
      "/offices",
    );
    expect(screen.getByRole("link", { name: /^Shifts\b/i })).toHaveAttribute(
      "href",
      "/shifts",
    );
  });
});

