import { ImageResponse } from "next/og";

export const alt = "Kevin Li — Software Engineer. CS @ UCF.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", background: "#F6F3EE", color: "#29251f", padding: "80px", borderLeft: "16px solid #CA772E" }}>
            <div style={{ display: "flex", fontSize: 28, color: "#a75e48", marginBottom: 40 }}>kevli.dev</div>
            <div style={{ display: "flex", fontSize: 96, fontWeight: 700 }}>Kevin Li</div>
            <div style={{ display: "flex", fontSize: 38, marginTop: 24 }}>Software Engineer · CS @ UCF</div>
            <div style={{ display: "flex", fontSize: 26, color: "#655e54", marginTop: 56 }}>Projects, experience, and a place to pull up a chair.</div>
        </div>,
        size,
    );
}
