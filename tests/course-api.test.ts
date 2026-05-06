import { afterEach, describe, expect, it, vi } from "vitest"
import { fetchCoursesPage } from "@/lib/course-api"

describe("course API client", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it("returns an empty course page when course search fetch fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")))
    vi.spyOn(console, "error").mockImplementation(() => {})

    await expect(fetchCoursesPage({ search: "math" })).resolves.toEqual({
      courses: [],
      total: 0,
      page: 1,
      totalPages: 0,
    })
  })
})
