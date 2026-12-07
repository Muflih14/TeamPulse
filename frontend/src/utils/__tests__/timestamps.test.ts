import {
  mapTimestampsFromApi,
  mapTimestampsToApi,
} from "@/utils/timestamps";

describe("timestamp case mapping", () => {
  it("maps snake_case API timestamps to camelCase", () => {
    expect(
      mapTimestampsFromApi({
        id: "1",
        created_at: "2026-01-01T00:00:00.000Z",
        updated_at: "2026-01-02T00:00:00.000Z",
      }),
    ).toEqual({
      id: "1",
      createdAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-02T00:00:00.000Z",
    });
  });

  it("maps camelCase body timestamps to snake_case for the API", () => {
    expect(
      mapTimestampsToApi({
        name: "HQ",
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-02T00:00:00.000Z",
      }),
    ).toEqual({
      name: "HQ",
      created_at: "2026-01-01T00:00:00.000Z",
      updated_at: "2026-01-02T00:00:00.000Z",
    });
  });
});
