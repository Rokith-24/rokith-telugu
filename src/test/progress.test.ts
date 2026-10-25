import { describe, expect, it } from "vitest";
import { schedule, normalize, INTERVALS } from "@/lib/progress";

describe("revision schedule", () => {
  it("wrong answer is due again immediately", () => {
    expect(schedule({ box: 3, due: 0 }, false, 1000)).toEqual({ box: 0, due: 1000 });
  });
  it("first correct answer is due in one day", () => {
    expect(schedule(undefined, true, 0)).toEqual({ box: 1, due: INTERVALS[1] });
    expect(INTERVALS[1]).toBe(86_400_000);
  });
  it("caps at seven days", () => {
    expect(schedule({ box: 3, due: 0 }, true, 0).due).toBe(7 * 86_400_000);
  });
  it("answers ignore case and punctuation", () => {
    expect(normalize("  Naaku  Paalu kaavaali. ")).toBe("naaku paalu kaavaali");
  });
});
