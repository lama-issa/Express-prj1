import resizeImage from "../src/utilities/resizeImage";
import fs from "fs";

describe("Test resizeImage function", () => {
  it("resizes image successfully", async () => {
    const output = await resizeImage("fjord", 200, 200);
    expect(fs.existsSync(output)).toBeTrue();
  });

  it("fails with wrong filename", async () => {
    await expectAsync(resizeImage("wrongname", 200, 200)).toBeRejected();
  });
});
