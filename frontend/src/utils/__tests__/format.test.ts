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

  it("formats and title-cases status labels", () => {
    expect(formatStatus("on_leave")).toBe("on leave");
    expect(titleCaseStatus("on_leave")).toBe("On leave");
  });
});
