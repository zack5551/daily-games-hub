import { fillStory, storyToPlainText, templateSlots } from "./index";

describe("fillStory", () => {
  it("fills slots, picks a/an and capitalises sentences", () => {
    const t = "in the {0}, {a:1} was found. The weapon? {a:2}.";
    const text = storyToPlainText(fillStory(t, ["mudroom", "taxidermist", "expired coupon"]));
    expect(text).toBe("In the mudroom, a taxidermist was found. The weapon? An expired coupon.");
  });

  it("marks missing answers", () => {
    const segs = fillStory("Hidden in the {0}.", [null]);
    expect(segs[1]).toMatchObject({ kind: "answer", text: "???", missing: true });
  });

  it("lists slots", () => expect(templateSlots("{0} and {a:3}")).toEqual([0, 3]));
});
