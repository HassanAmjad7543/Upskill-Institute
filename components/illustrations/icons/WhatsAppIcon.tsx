/** The chat-bubble icon used on every WhatsApp button. */
export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    >
      <path d="M4 20l1.4-4A8 8 0 1 1 8.2 19z" />
    </svg>
  );
}
