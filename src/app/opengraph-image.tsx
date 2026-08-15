import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0F1720";
const PAPER = "#EDEAE3";
const SIGNAL = "#E8A33D";
const TRACE = "#4FA8A0";
const RULE = "#2A3846";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: INK,
          padding: "80px 90px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: SIGNAL,
              boxShadow: `0 0 24px 6px ${SIGNAL}55`,
            }}
          />
          <div
            style={{
              color: TRACE,
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            Full-stack developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            color: PAPER,
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: -1,
            lineHeight: 1.05,
          }}
        >
          Daniel Rosero
        </div>

        <div
          style={{
            display: "flex",
            color: `${PAPER}A6`,
            fontSize: 30,
            marginTop: 26,
            maxWidth: 900,
          }}
        >
          Vue, FastAPI y Python en sistemas de producción — tiempo real y
          pipelines de datos automatizados.
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginTop: 56,
            paddingTop: 28,
            borderTop: `1px solid ${RULE}`,
            color: `${PAPER}80`,
            fontSize: 24,
            letterSpacing: 2,
          }}
        >
          CALI, COLOMBIA · GITHUB.COM/DANIELALEJANDROROSERO
        </div>
      </div>
    ),
    { ...size }
  );
}
