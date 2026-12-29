import { describe, expect, it } from "vitest";
import { params } from "./params";

// Kit runs a matcher through its `~standard` validator and treats any `issues`
// as "this route does not match" (kit's src/utils/routing.js, `run_matcher`).
// A matcher that took every segment would serve /anything/about as a preview.
const accepts = (value: unknown) => {
  const result = params.preview["~standard"].validate(value as string);
  if (result instanceof Promise) throw new Error("kit refuses an async matcher");
  return !result.issues;
};

describe("the [[preview=preview]] matcher", () => {
  it("takes the literal segment `preview`", () => {
    expect(accepts("preview")).toBe(true);
  });

  it.each(["previewx", "Preview", "about", "", undefined])("refuses %j", (value) => {
    expect(accepts(value)).toBe(false);
  });
});
