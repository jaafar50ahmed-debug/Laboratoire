import { Box } from "@mui/material";

/**
 * Affiche du texte avec :
 * - Retours à la ligne respectés
 * - Liens URL détectés et rendus cliquables
 */
export default function RichTextContent({ text, component = "div", sx = {} }) {
    if (!text || typeof text !== "string") return null;

    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;

    const renderLine = (line) => {
        const parts = line.split(urlRegex);
        return parts.map((part, i) => {
            if (/^(https?:\/\/|www\.)/i.test(part)) {
                const href = part.startsWith("www.") ? `https://${part}` : part;
                return (
                    <a
                        key={i}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            color: "#2979b8",
                            textDecoration: "underline",
                            wordBreak: "break-all",
                        }}
                    >
                        {part}
                    </a>
                );
            }
            return part;
        });
    };

    const lines = text.split("\n");

    return (
        <Box
            component={component}
            sx={{
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                lineHeight: 1.8,
                "& a:hover": { opacity: 0.85 },
                ...sx,
            }}
        >
            {lines.map((line, i) => (
                <span key={i}>
                    {i > 0 && <br />}
                    {renderLine(line)}
                </span>
            ))}
        </Box>
    );
}
