
import { Check, Send, Palette } from "lucide-react";
import { useThemeStore } from "../store/useThemeStore";

const themes = [
  "light", "dark", "cupcake", "bumblebee",
  "emerald", "corporate", "synthwave", "retro",
  "cyberpunk", "valentine", "halloween", "garden",
  "forest", "aqua", "lofi", "pastel",
  "fantasy", "wireframe", "black", "luxury",
  "dracula", "cmyk", "autumn", "business",
  "acid", "lemonade", "night", "coffee",
  "winter", "dim", "nord", "sunset",
  "caramellatte", "abyss", "silk"
];

const SettingPage = () => {
  const { theme: selectedTheme, setTheme } = useThemeStore();

  return (
    <div className="min-h-full bg-base-200 px-4 py-6 sm:py-8">

      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Palette size={25} />
            <h1 className="text-2xl font-bold">
              Theme Settings
            </h1>
          </div>

          <p className="text-base-content/60">
            Choose a theme for your chat interface
          </p>
        </div>

        {/* Theme Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 sm:gap-4">

          {themes.map((theme) => (
            <button
              key={theme}
              onClick={() => setTheme(theme)}
              className="group flex flex-col items-center gap-2"
            >

              {/* Theme Color Preview */}
              <div
                data-theme={theme}
                className={`relative w-full rounded-lg border-2 p-1 transition-all
                  ${
                    selectedTheme === theme
                      ? "border-primary scale-105"
                      : "border-base-content/20 hover:border-primary"
                  }`}
              >

                <div className="flex gap-1 h-6 overflow-hidden rounded">

                  <div className="bg-primary flex-1 rounded-sm" />
                  <div className="bg-secondary flex-1 rounded-sm" />
                  <div className="bg-accent flex-1 rounded-sm" />
                  <div className="bg-neutral flex-1 rounded-sm" />

                </div>

                {selectedTheme === theme && (
                  <div className="absolute -top-2 -right-2 bg-primary text-primary-content rounded-full p-1">
                    <Check size={12} />
                  </div>
                )}

              </div>

              <span className={`text-xs capitalize ${
                selectedTheme === theme
                  ? "font-bold text-primary"
                  : "text-base-content/70"
              }`}>
                {theme}
              </span>

            </button>
          ))}

        </div>

        {/* Preview Heading */}
        <div className="mt-12 mb-4">
          <h2 className="text-xl font-bold">Preview</h2>
          <p className="text-sm text-base-content/60">
            This is how your chat interface will look
          </p>
        </div>

        {/* Chat Preview */}
        <div className="bg-base-100 border border-base-300 rounded-xl p-4 sm:p-8 max-w-3xl mx-auto shadow-sm">

          {/* User */}
          <div className="flex items-center gap-3 mb-8">
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content w-10 rounded-full">
                <span>J</span>
              </div>
            </div>

            <div>
              <p className="font-semibold text-sm">John Doe</p>
              <p className="text-xs text-base-content/50">
                Online
              </p>
            </div>
          </div>

          {/* Received Message */}
          <div className="chat chat-start mb-4">
            <div className="chat-bubble chat-bubble-neutral">
              Hey! How's it going?
            </div>
            <div className="chat-footer text-xs opacity-50">
              12:00 PM
            </div>
          </div>

          {/* Sent Message */}
          <div className="chat chat-end mb-8">
            <div className="chat-bubble chat-bubble-primary">
              I'm doing great! Just working on some new features.
            </div>
            <div className="chat-footer text-xs opacity-50">
              12:01 PM
            </div>
          </div>

          {/* Message Input */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              className="input input-bordered flex-1"
              readOnly
            />

            <button className="btn btn-primary">
              <Send size={18} />
            </button>
          </div>

        </div>

        <p className="text-center text-xs text-base-content/50 mt-4">
          Selected theme: <span className="font-semibold capitalize">{selectedTheme}</span>
        </p>

      </div>
    </div>
  );
};

export default SettingPage;
