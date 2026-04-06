export function HomeMobileChatFab() {
  return (
    <button
      type="button"
      className="fixed bottom-6 right-6 z-100 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl md:hidden"
      aria-label="Chat"
    >
      <span
        className="material-symbols-outlined"
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        chat
      </span>
    </button>
  );
}
