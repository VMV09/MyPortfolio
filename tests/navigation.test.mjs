import test from "node:test";
import assert from "node:assert/strict";
import { getAnchorId, getInternalDestination, resolveRoute } from "../src/lib/navigation.js";

const current = "https://portfolio.example/";
const click = { button: 0, defaultPrevented: false };
const anchor = (href, attributes = {}) => ({ href, target: attributes.target || "", hasAttribute: (key) => key in attributes });

test("application links preserve their query and fragment", () => {
  assert.equal(getInternalDestination(click, anchor(`${current}projects/insight?source=resume#overview`), current), "/projects/insight?source=resume#overview");
  assert.equal(getInternalDestination(click, anchor(`${current}#flagship-projects`), current), "/#flagship-projects");
});

test("modified clicks and browser-managed links retain native behavior", () => {
  for (const modifier of ["metaKey", "ctrlKey", "shiftKey", "altKey", "defaultPrevented"]) {
    assert.equal(getInternalDestination({ ...click, [modifier]: true }, anchor(current), current), null);
  }
  for (const link of [anchor(`${current}resume.pdf`), anchor(`${current}media/photo.webp`),
    anchor(current, { target: "_blank" }), anchor(current, { download: "resume.pdf" }),
    anchor("mailto:someone@example.com"), anchor("https://another.example/")]) {
    assert.equal(getInternalDestination(click, link, current), null);
  }
  assert.equal(getInternalDestination({ ...click, button: 1 }, anchor(current), current), null);
  assert.equal(getInternalDestination(click, anchor(current, { target: "_self" }), current), "/");
});

test("unrecognized paths resolve to a missing page", () => {
  assert.deepEqual(resolveRoute("/events/seminar/"), { type: "event", slug: "seminar" });
  for (const pathname of ["/missing", "/events/", "/events/talk/extra", "/projects/"]) {
    assert.equal(resolveRoute(pathname).type, "notFound");
  }
});

test("malformed and encoded fragments are safe ID lookups", () => {
  assert.equal(getAnchorId("#%"), "%");
  assert.equal(getAnchorId("#research%20notes"), "research notes");
  assert.equal(getAnchorId("#[not-a-selector]"), "[not-a-selector]");
});
