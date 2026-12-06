import { createLookup } from "@/utils/lookup";

describe("createLookup", () => {
  it("resolves labels by id and falls back when missing", () => {
    const lookup = createLookup(
      [
        { id: "1", name: "HQ" },
        { id: "2", name: "East" },
      ],
      (item) => item.id,
      (item) => item.name,
    );

    expect(lookup("1")).toBe("HQ");
    expect(lookup("missing")).toBe("Unknown");
  });
});
