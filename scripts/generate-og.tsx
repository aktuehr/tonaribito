import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const root = join(import.meta.dirname, "..");

const logoVertical = {
  src: "brand/logo-3-tate.png",
  width: 1638,
  height: 1638,
};

async function main() {
  const logoBytes = await readFile(join(root, "public", logoVertical.src));
  const logoSrc = `data:image/png;base64,${logoBytes.toString("base64")}`;

  const logoWidth = 220;
  const logoHeight = Math.round((logoWidth * logoVertical.height) / logoVertical.width);

  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #ffffff 0%, #f4f9fd 48%, #e8f3fb 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 380,
            height: 380,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.96), rgba(201,228,247,0.45) 55%, rgba(5,134,204,0.08) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 420,
            height: 420,
            borderRadius: "50%",
            border: "2px solid rgba(255,255,255,0.88)",
          }}
        />
        <img src={logoSrc} width={logoWidth} height={logoHeight} alt="" />
      </div>
    ),
    { width: 1200, height: 630 },
  );

  await writeFile(join(root, "public", "og.png"), Buffer.from(await image.arrayBuffer()));
  console.log("Generated public/og.png");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
