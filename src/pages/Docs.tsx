import { C, mono, sans } from "../lib/theme";
import { Logo } from "../components/Logo";

const SECTIONS = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <>
        <p>
          <strong>Tine</strong> is a second cursor that lives beside your cursor — it watches, helps,
          and does the work. It works across your Mac's apps without special integrations, triggered
          by a hotkey or your voice.
        </p>
        <p>
          Tine reads the active app, your selection, and your recent moves. It understands what you
          are doing and can draft replies, fill forms, navigate multi-step workflows, and execute
          tasks across apps — all while staying on-device by default.
        </p>
      </>
    ),
  },
  {
    id: "installation",
    title: "Installation",
    content: (
      <>
        <p>Tine is a native macOS app (macOS 14+).</p>
        <div className="docs-callout">
          <strong>Download for Mac</strong>
          <br />
          Coming soon — join the early access list to get notified.
        </div>
        <h4>System requirements</h4>
        <ul>
          <li>macOS Sonoma 14.0 or later</li>
          <li>Apple Silicon (M1 / M2 / M3 / M4)</li>
          <li>Screen Recording permission (for reading app content)</li>
          <li>Accessibility permission (for cursor control in Take Over mode)</li>
          <li>Microphone permission (for voice mode)</li>
        </ul>
        <p>
          Tine does not require an internet connection for core functionality. On-device inference
          means your context never leaves your machine unless you explicitly choose a cloud model.
        </p>
      </>
    ),
  },
  {
    id: "modes",
    title: "Three modes",
    content: (
      <>
        <p>Tine works in three modes that correspond to how much involvement you want.</p>

        <div className="docs-card">
          <h4>
            <span style={{ color: C.brandText }}>01 · Watch</span> — It observes.
          </h4>
          <p>
            Tine sits beside your cursor and reads the active app, your selection, and your recent
            moves. It builds context silently — no prompts, no copy-paste, no context to re-explain
            every time you switch tasks.
          </p>
          <p>
            This is the default mode. Tine is always watching so it can help the moment you need it.
          </p>
        </div>

        <div className="docs-card">
          <h4>
            <span style={{ color: C.brandText }}>02 · Assist</span> — It suggests.
          </h4>
          <p>
            When Tine spots something it can do, it offers a suggestion — a draft reply, a form
            fill, a next step — right where you are. A small prompt appears near the cursor.
          </p>
          <p>
            One keystroke to accept the suggestion, one to dismiss it. Everything stays in your
            active window; no tab-hopping or clipboard juggling.
          </p>
          <ul>
            <li>Draft replies in Mail, Slack, Linear, and more</li>
            <li>Fill out signup forms and surveys</li>
            <li>Summarize selected text</li>
            <li>Translate, rephrase, or expand content</li>
          </ul>
        </div>

        <div className="docs-card">
          <h4>
            <span style={{ color: C.brandText }}>03 · Take Over</span> — It acts.
          </h4>
          <p>
            Hand Tine a goal and it drives the cursor itself — clicking through multi-step work
            across apps, tabs, and screens while you watch.
          </p>
          <p>
            Grab the mouse or press the hotkey to pause it instantly. You stay in full control.
          </p>
          <ul>
            <li>Submit expense reports across several tools</li>
            <li>Book meeting rooms and send calendar invites</li>
            <li>Fill out comprehensive forms end-to-end</li>
            <li>Migrate data between apps</li>
          </ul>
        </div>
      </>
    ),
  },
  {
    id: "voice",
    title: "Voice commands",
    content: (
      <>
        <p>
          Tine supports hands-free operation through voice. Press the voice hotkey, say what you
          want, and Tine handles the rest — while you keep working.
        </p>
        <ul>
          <li>
            <strong>Wake word / hotkey</strong> — press ⌘⇧V or configure your own trigger
          </li>
          <li>
            <strong>Live transcript</strong> — see what Tine heard as you speak
          </li>
          <li>
            <strong>Noise locking</strong> — hears you, not the room or the TV
          </li>
          <li>
            <strong>Non-blocking</strong> — runs while you keep typing or mousing
          </li>
        </ul>
        <p>
          Voice processing runs on-device. No audio data is sent to the cloud unless you
          explicitly enable a cloud transcription provider.
        </p>
      </>
    ),
  },
  {
    id: "controls",
    title: "Controls & privacy",
    content: (
      <>
        <p>Tine is designed to give you full visibility and control at all times.</p>

        <h4>Hotkeys</h4>
        <table className="docs-table">
          <thead>
            <tr>
              <th>Action</th>
              <th>Shortcut</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Summon Tine</td>
              <td>⌘⇧␣</td>
            </tr>
            <tr>
              <td>Accept suggestion</td>
              <td>⏎</td>
            </tr>
            <tr>
              <td>Dismiss suggestion</td>
              <td>⎋</td>
            </tr>
            <tr>
              <td>Voice mode</td>
              <td>⌘⇧V</td>
            </tr>
            <tr>
              <td>Pause / kill switch</td>
              <td>⎋ (during takeover)</td>
            </tr>
            <tr>
              <td>Toggle watch permissions</td>
              <td>⌘⇧P</td>
            </tr>
          </tbody>
        </table>

        <h4>Privacy guarantees</h4>
        <ul>
          <li>Runs on-device by default — no data leaves your Mac</li>
          <li>Every takeover needs your explicit approval before it starts</li>
          <li>Tine watches only the apps and content you allow in Settings</li>
          <li>One hotkey kill switch stops any takeover instantly</li>
          <li>Nothing is recorded or logged without your consent</li>
          <li>The audit log shows exactly what Tine saw and did</li>
        </ul>
      </>
    ),
  },
  {
    id: "faq",
    title: "FAQ",
    content: (
      <>
        <div className="docs-card">
          <h4>Does Tine work with every app?</h4>
          <p>
            Tine works with any standard macOS app — it reads UI elements through the accessibility
            API and screen content through Screen Recording. It does not need per-app integrations
            or SDKs. Some very custom UI frameworks may have limited readability.
          </p>
        </div>

        <div className="docs-card">
          <h4>Can I use Tine without internet?</h4>
          <p>
            Yes. Core functionality runs on-device. Cloud models can be enabled in Settings for
            higher quality on complex tasks, but everything works offline by default.
          </p>
        </div>

        <div className="docs-card">
          <h4>How is this different from Copilot / Cursor / Claude?</h4>
          <p>
            Tine is not a coding tool — it is a system-level agent that works with <em>every</em>{" "}
            app on your Mac. While Copilot lives in VS Code and Cursor is a code editor, Tine lives
            in your menu bar and interacts with Mail, Slack, Safari, Calendar, Finder, and any other
            app you use. It reads your screen, not just a text buffer.
          </p>
        </div>

        <div className="docs-card">
          <h4>Can Tine write code?</h4>
          <p>
            Tine can interact with code editors just like any other app — it can type, navigate, and
            execute commands in VS Code, Xcode, or Terminal. But it is not designed specifically for
            coding workflows. Use it when the task spans multiple tools.
          </p>
        </div>

        <div className="docs-card">
          <h4>Is my data used to train models?</h4>
          <p>
            No. When running on-device, your data never leaves your machine. When using cloud models,
            only the specific task context is sent to your chosen provider — it is never used for
            training. See our Privacy &amp; Terms for full details.
          </p>
        </div>

        <div className="docs-card">
          <h4>How do I get started?</h4>
          <p>
            Download the app, grant the required permissions (Screen Recording, Accessibility, and
            optionally Microphone), and summon Tine with ⌘⇧␣. The first run walks you through the
            setup step by step.
          </p>
        </div>
      </>
    ),
  },
];

export function Docs() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: C.bg,
        color: C.ink,
        fontFamily: sans,
      }}
    >
      {/* nav */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: C.bg,
          padding: "14px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${C.faint}`,
        }}
      >
        <a href="/" style={{ textDecoration: "none", display: "flex" }}>
          <Logo />
        </a>
        <a
          href="/"
          style={{
            fontFamily: mono,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            background: C.softBlue,
            color: C.ink,
            padding: "9px 15px",
            borderRadius: 6,
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          ← Back to site
        </a>
      </nav>

      {/* layout: sidebar + content */}
      <div
        style={{
          display: "flex",
          maxWidth: 1200,
          margin: "0 auto",
          padding: "40px 28px 80px",
          gap: 48,
        }}
      >
        {/* sidebar */}
        <nav
          style={{
            flex: "0 0 200px",
            position: "sticky",
            top: 72,
            alignSelf: "flex-start",
            fontFamily: mono,
            fontSize: 12,
            lineHeight: 1.8,
          }}
        >
          <div style={{ fontWeight: 600, marginBottom: 8, color: C.ink, letterSpacing: "0.04em" }}>
            Documentation
          </div>
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`/docs#${s.id}`}
              style={{
                display: "block",
                color: C.sub,
                textDecoration: "none",
                padding: "2px 0",
                transition: "color 0.15s",
              }}
              className="hv-link"
            >
              {s.title}
            </a>
          ))}
        </nav>

        {/* main content */}
        <main style={{ flex: 1, minWidth: 0, maxWidth: 720 }}>
          <h1
            style={{
              fontSize: 32,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              margin: "0 0 6px",
            }}
          >
            Documentation
          </h1>
          <p style={{ fontSize: 14, color: C.sub, margin: "0 0 40px", lineHeight: 1.6, maxWidth: "52ch" }}>
            Everything you need to know about Tine — how it works, how to set it up, and how to
            stay in control.
          </p>

          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} style={{ marginBottom: 48 }}>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 500,
                  letterSpacing: "-0.015em",
                  margin: "0 0 16px",
                  paddingBottom: 10,
                  borderBottom: `1px solid ${C.faint}`,
                }}
              >
                {s.title}
              </h2>
              <div className="docs-body">{s.content}</div>
            </section>
          ))}

          <footer
            style={{
              marginTop: 64,
              paddingTop: 24,
              borderTop: `1px solid ${C.faint}`,
              fontFamily: mono,
              fontSize: 11,
              color: C.sub,
            }}
          >
            <p>© 2026 Tine Computer, Inc. &middot; San Francisco</p>
          </footer>
        </main>
      </div>
    </div>
  );
}