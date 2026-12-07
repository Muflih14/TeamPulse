import {
  mapStaffBodyToApi,
  mapStaffFromApi,
  staffStatusFromApi,
  staffStatusToApi,
} from "@/utils/staff-status";

describe("staff status mapping", () => {
  it("maps API snake_case statuses to frontend camelCase", () => {
    expect(staffStatusFromApi("on_leave")).toBe("onLeave");
    expect(staffStatusToApi("onLeave")).toBe("on_leave");
  });

  it("maps staff records at the API boundary", () => {
    expect(mapStaffFromApi({ id: "1", status: "on_leave" })).toEqual({
      id: "1",
      status: "onLeave",
    });
    expect(mapStaffBodyToApi({ status: "onLeave", role: "Engineer" })).toEqual({
      status: "on_leave",
      role: "Engineer",
    });
  });
});
