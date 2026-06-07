import { BookOpenText, Camera, Code2, Mail } from "lucide-react";

export function SocialIcon({ label, size = 19 }: { label: string; size?: number }) {
  const normalized = label.toLowerCase();

  if (normalized.includes("linkedin")) {
    return (
      <span
        className="inline-grid place-items-center font-black leading-none"
        style={{ width: size, height: size, fontSize: size * 0.72 }}
        aria-hidden="true"
      >
        in
      </span>
    );
  }

  if (normalized.includes("github")) {
    return <Code2 size={size} />;
  }

  if (normalized.includes("mail")) {
    return <Mail size={size} />;
  }

  if (normalized.includes("instagram")) {
    return <Camera size={size} />;
  }

  return <BookOpenText size={size} />;
}
