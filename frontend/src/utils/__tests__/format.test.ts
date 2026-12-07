import {
  formatStatus,
  staffFullName,
  titleCaseStatus,
} from "@/utils/format";

describe("format utils", () => {
  it("builds a staff full name", () => {
    expect(
      staffFullName({ firstName: "Ada", lastName: "Lovelace" }),
    ).toBe("Ada Lovelace");
  });

  it("formats and title-cases camelCase status labels", () => {
    expect(formatStatus("onLeave")).toBe("on leave");
    expect(titleCaseStatus("onLeave")).toBe("On leave");
  });
});
