import Image from "next/image";
import {
  Activity,
  Apple,
  Bot,
  BrainCircuit,
  Check,
  Gauge,
  GitFork,
  Layers3,
  LockKeyhole,
  RadioTower,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Zap,
} from "lucide-react";
import { DownloadButton } from "@/components/download-button";
import { ScreenshotCarousel } from "@/components/screenshot-carousel";

const featureCards = [
  {
    icon: Apple,
    title: "Native macOS",
    text: "A real SwiftUI app with native windows, split views, toolbar controls, command menus, and macOS ergonomics.",
  },
  {
    icon: Gauge,
    title: "Blazing fast",
    text: "Kubeconfig discovery appears immediately, cluster calls are cancellable, and resource lists stay responsive under load.",
  },
  {
    icon: BrainCircuit,
    title: "Cluster-aware AI",
    text: "Ask about a selected resource with redacted context, related pod health, events, environment, and log snippets visible before provider calls.",
  },
  {
    icon: ShieldCheck,
    title: "Safe operations",
    text: "Scale, restart, delete, and apply YAML through dry-run previews, diffs, typed confirmations, and local action history.",
  },
];

const workflow = [
  "Discover kubeconfig contexts",
  "Connect through exec auth",
  "Browse live resources",
  "Inspect YAML, events, env, and logs",
  "Preview safe actions before applying",
  "Ask AI with visible redacted context",
];

const stats = [
  ["0.6.0", "current release"],
  ["SwiftUI", "native interface"],
  ["DMG", "signed download"],
  ["AI", "optional provider"],
];

const pillars = [
  {
    icon: Layers3,
    title: "Dense but calm",
    text: "Kubernetes has too much surface area for toy dashboards. Vibekube keeps tables, inspectors, and sidebars quiet, stable, and scannable.",
  },
  {
    icon: RadioTower,
    title: "Live cluster feel",
    text: "Watches, reconnect status, version-aware refresh, and streaming logs make the app feel close to the control plane.",
  },
  {
    icon: ShieldCheck,
    title: "Safe by default",
    text: "Secrets stay masked, diagnostics are redacted, AI context is visible before it leaves the machine, and mutations require previews and confirmation.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="site-glow site-glow-one" />
      <div className="site-glow site-glow-two" />

      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand-mark" href="#top" aria-label="Vibekube home">
          <Image src="/vibekube-icon.png" alt="" width={48} height={48} priority />
          <span>
            <strong>Vibekube</strong>
            <em>Cluster cockpit</em>
          </span>
        </a>
        <div className="nav-links">
          <a href="#native">Native</a>
          <a href="#screenshots">Screenshots</a>
          <a className="nav-github" href="https://github.com/rovnyart/vibekube" target="_blank" rel="noreferrer">
            <GitFork className="size-4" />
            GitHub
          </a>
          <a className="nav-download" href="#download">Download</a>
        </div>
      </nav>

      <section className="hero-shell" id="top">
        <div className="hero-copy">
          <div className="hero-kicker">
            <Sparkles className="size-4" />
            Native Kubernetes control, tuned for macOS
          </div>
          <h1>Vibekube</h1>
          <p className="hero-subtitle">
            A fast, AI-powered Kubernetes cockpit for people who live on macOS and want
            their cluster tools to feel like the rest of the system.
          </p>

          <div className="hero-actions" id="download">
            <DownloadButton />
            <a className="secondary-button" href="#screenshots">
              Preview the app
            </a>
          </div>

          <div className="hero-proof">
            {stats.map(([value, label]) => (
              <div key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-product" aria-label="Vibekube app preview">
          <div className="native-window">
            <div className="window-chrome">
              <span />
              <span />
              <span />
            </div>
            <div className="app-preview">
              <aside>
                <div className="cluster-pill">
                  <span className="status-dot" />
                  kind-vibekube-dev
                </div>
                {["Dashboard", "Workloads", "Network", "Config", "Storage", "Logs"].map(
                  (item, index) => (
                    <div key={item} className={index === 1 ? "preview-row active" : "preview-row"}>
                      <span />
                      {item}
                    </div>
                  ),
                )}
              </aside>
              <section>
                <div className="preview-toolbar">
                  <span>Pods</span>
                  <span>all namespaces</span>
                </div>
                <div className="metric-strip">
                  <PreviewMetric value="24" label="running pods" />
                  <PreviewMetric value="6" label="nodes ready" />
                  <PreviewMetric value="live" label="watch status" />
                </div>
                <div className="preview-table">
                  {[
                    ["api-gateway", "Running", "2/2", "default"],
                    ["worker-sync", "Running", "1/1", "ops"],
                    ["metrics-agent", "Running", "1/1", "kube-system"],
                    ["checkout-v2", "Pending", "0/1", "prod"],
                  ].map(([name, status, ready, namespace]) => (
                    <div key={name}>
                      <span>{name}</span>
                      <span>{status}</span>
                      <span>{ready}</span>
                      <span>{namespace}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section className="feature-grid" id="native">
        {featureCards.map((feature) => (
          <article key={feature.title} className="feature-card">
            <feature.icon className="size-5" />
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </article>
        ))}
      </section>

      <section className="section-shell split-section">
        <div className="section-heading">
          <p className="eyebrow">Not a website in a trench coat</p>
          <h2>It is not Electron. It is not Tauri. It is a native macOS app.</h2>
          <p>
            Vibekube uses SwiftUI and macOS-native interaction patterns: window
            toolbars, split views, native tables, popovers, keyboard shortcuts, and
            system materials where they actually help.
          </p>
        </div>

        <div className="workflow-panel">
          {workflow.map((item) => (
            <div key={item}>
              <Check className="size-4" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="pillar-grid">
        {pillars.map((pillar) => (
          <article key={pillar.title}>
            <pillar.icon className="size-6" />
            <h2>{pillar.title}</h2>
            <p>{pillar.text}</p>
          </article>
        ))}
      </section>

      <ScreenshotCarousel />

      <section className="section-shell open-source-band">
        <div className="section-heading">
          <p className="eyebrow">Open source</p>
          <h2>Built in public, hackable by design.</h2>
          <p>
            Vibekube is open source, from the native SwiftUI interface to the
            Kubernetes client internals. Read the code, follow the roadmap, fork it,
            or leave a star if the project clicks with your workflow.
          </p>
        </div>
        <a
          className="repo-card"
          href="https://github.com/rovnyart/vibekube"
          target="_blank"
          rel="noreferrer"
          aria-label="Open rovnyart/vibekube on GitHub"
        >
          <div className="repo-card-icon">
            <GitFork className="size-7" />
          </div>
          <div>
            <span>github.com/rovnyart</span>
            <strong>vibekube</strong>
            <em>Star, fork, inspect, contribute</em>
          </div>
        </a>
      </section>

      <section className="section-shell ai-band">
        <div>
          <p className="eyebrow">AI without mystery meat</p>
          <h2>Ask about the thing you are already looking at.</h2>
          <p>
            Vibekube AI starts from the selected resource, gathers read-only evidence
            such as events, related Pods, environment, and bounded log snippets, then
            shows what context is being used. Suggestions stay copy-only unless you
            choose to preview and apply normal Vibekube actions yourself.
          </p>
        </div>
        <div className="ai-card">
          <Bot className="size-7" />
          <span>Analyze this Pod</span>
          <strong>Reads redacted context, selected logs, conditions, related resources, and events before answering.</strong>
        </div>
      </section>

      <section className="final-cta">
        <div>
          <p className="eyebrow">Direct macOS download</p>
          <h2>Install the latest signed DMG.</h2>
          <p>
            The button reads the public MinIO bucket, finds the highest
            `Vibekube-x.y.z.dmg` semver release, and links straight to it.
          </p>
        </div>
        <DownloadButton />
      </section>

      <footer>
        <div>
          <TerminalSquare className="size-4" />
          Built from a native SwiftUI codebase.
        </div>
        <div>
          <LockKeyhole className="size-4" />
          Local-first workflows, redacted diagnostics.
        </div>
        <div>
          <Zap className="size-4" />
          Fast enough to stay out of your way.
        </div>
        <div>
          <Activity className="size-4" />
          Watch-driven resource freshness.
        </div>
        <a href="https://github.com/rovnyart/vibekube" target="_blank" rel="noreferrer">
          <GitFork className="size-4" />
          Open source on GitHub.
        </a>
      </footer>
    </main>
  );
}

function PreviewMetric({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
