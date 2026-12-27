# Dive Makeup Product Roadmap

> **Positioning**: **Dive Makeup — The Open-Source Desktop AI Companion.**  
> *See your screen. Guide your work. Stay in control.*  
> **`Apache-2.0`** (OSI-approved Open Source), built with pure Go (`1.27.5`, `CGO_ENABLED=0` across 6 release architectures) + MyGo native GPU UI (zero Electron, zero WebView), strict read-only Tutor isolation (`ADR-0002`), and isolated controlled execution (`ADR-0003` / `ADR-0004`).

---

## Current Release — `v0.10.0` (Deep/Shallow Water, Xiaoqian, KV-Cache + Reflector & `Skydive-Arena`)

Full release notes: [docs/releases/v0.10.0.md](releases/v0.10.0.md) · Benchmark report: [docs/SKYDIVE_ARENA_BENCHMARK.md](SKYDIVE_ARENA_BENCHMARK.md)

- **Deep/Shallow Water Redesign & Xiaoqian (小潜) Mascot (`#38`)**: Calm Shallow Water (Light) and Deep Water (Dark) themes meeting WCAG AA contrast, unified Xiaoqian mascot (`0fps` idle rest) across Floating Island, Onboarding, Practice Sheets, App Icon, and tray glyph, plus crisp vector practice sandboxes.
- **3-Step Onboarding & 4-Card Quick Settings**: Layered sea Onboarding with one clear recommended AI choice, plain-language permission/issue cards, and a compact single-scroll 4-card Quick Settings drawer (inline language dropdown, Response Style selector, DeepSeek · Flash screen-task preset, preserved `custom.api_key` OS Keychain slot).
- **Append-Only KV-Cache, System-1/2 Reflector & Real-OS `Skydive-Arena`**: Prefix-stable multi-step CUA flow (`MaxInPrefixImages=2`, `64 frames / 32 MiB` rolling quota), same-prefix low-think Reflector with `finish_reason="length"` rescue, `wait` 2×2 motion contact sheet, `wait_until_ms` / `hold` / drag `waypoints`, `obsgrid:v2` repeat guard, Windows 11 31-bit `SourceTag` truncation fix, and dual-track `[0..1000]` VLM coordinate normalization. Windows 11 Core 5 results (`tools/dive-eval`, zero DOM/CDP injection): **`GLM-5.4` `443.00`** (`22.15×` vs `20.00` baseline), **`DeepSeek-V4.1-Flash` `416.60`** peak (`342.10` 2-run mean), and **`MiniMax-M4` `319.20`**.
- **14 Official Signed Desktop Skills** *(incl. `skydive-arena-challenge`)*: Apache-2.0, read-only (`guide_only`/`L0`), zero-script visual packs with offline Ed25519 signing, monotonic `release_seq`, in-memory SHA-256 verification, and `agentskills.io` `SKILL.md` compatibility (`skydive-arena-challenge` added to the signed registry on `2026-12-28`, right after the `v0.10.0` tag).
- **10-Tool MCP 2.0 with Scoped `WindowLock` Masking**: Full `--mcp-stdio` harness featuring `WindowBoundsInPhysical` and `#0F172A` masking outside locked windows (`#34`) with fail-closed redaction on focus drift, unverified bounds, or out-of-view states, plus isolated multi-instance pool state directories.
- **Full macOS, Windows & Linux Wayland/X11 Parity**: macOS background sensitive `SCWindow` exclusion + z-order fallback (`#36`), Windows 11 same-IL `LLMHF_INJECTED` self-takeover & DXGI timeout caching (`#32`), Windows QuickInput `Enter` submit (`#33`), Linux Wayland Portal `SelectSources` / `restore_token` / non-blocking releases (`#28`), faster voice-to-action with 4-beat micro-feedback, `15 → 25` dynamic steps with **Continue (+15 steps)**, `SECURITY.md`, and SignPath `test-signing` CI preparation.

---

## Shipped Milestones (`v0.2` – `v0.9`)

| Version | Key Deliverables |
| :--- | :--- |
| **`v0.9.1`** (`2026-12-24`) | Windows 10 legacy iGPU all-black DXGI → GDI `BitBlt` fallback (`#30`), Linux KDE Wayland Portal persistence (`#23`), controlled `wayland-desktop` MCP dispatch (`#28`), opt-in RFC1918 LAN HTTP (`#29`), hardened `instructions.md` editor, and `SIGPIPE` / closed-`stderr` resilience. |
| **`v0.9.0`** (`2026-12-24`) | Nordic Sculpted Ceramic redesign (superseded by Deep/Shallow Water in `v0.10.0`), 3-state Floating Island, unified `460px` Task Panel with Replay & LIFO Undo, 3-tab Control Center, 3-step horizontal Onboarding, and 12 original illustrations across 8 locales. *(`v0.9.2` and `v0.9.3` were never tagged separately; their work shipped in `v0.10.0`.)* |
| **`v0.8.0`** (`2026-12-23`) | Skylight VoiceSea 3-layer RMS Bézier wave island, first-class **MOSS Platform** (`api.mosi.cn`, pure-Go `48kHz → 24kHz` TTS resampling), live cloud `/v1/models` discovery, capability micro-badges, and paste-key prefix auto-switching. |
| **`v0.7.12` – `v0.7.15`** | Zero-LLM web-app URL routing with `[open_app_not_found]` recovery, 7-code zero-PII privacy pause reasons, 4-in-1 `Check my computer`, mic test & `SegmentCoalescer`, 8-locale LIFO `"Undo that"`, Wayland fractional scaling (`#23`), fail-closed config/SQLite physical erase, 3-layer `open_url` routing, and native `node24` CI. |
| **`v0.7.8` – `v0.7.11`** | Hybrid Tap/Hold-to-Talk voice overhaul (`#18`), full-duplex voice 4-piece guard, 9-line scroll verification, `One window only` lock, offline `SenseVoice-Small int8` (~166 MB), 4-mode Operation Safety, 60fps AI cursor companion, OpenCode Go preset (`#16`–`#18`), micro-batches, and FluidCursor 2D comet motion. |
| **`v0.7.0` – `v0.7.6`** | Floating Island (`260×44` + `44×44` MiniOrb), 10-platform OS Keychain Vault, CLI subscription bridges (`!mas && !msstore`), native pure-Go Linux M1 Wayland/X11 capture (`#14`), Logo-Echoing AI Action Cursor, and direct-build `AI Auto` defaults. |
| **`v0.6.0`** (`2026-12-20`) | **Desktop Skills Ecosystem** (`dive.makeup/skills`, 13 official Ed25519-signed read-only packs, `SKILL.md` compatibility, Record a Skill), cloud AI consent gate, Mac App Store (`0-SPI`) & Microsoft Store (`WACK 24/24`) packaging. |
| **`v0.5.0` – `v0.5.4`** | 5-Backend Local Engine (managed `llama-server`, Ollama, LM Studio, **AMD Lemonade Server**, **Apple Silicon oMLX**), Doubao-Seed-Realtime-1.0, OpenAI `/v1/responses`, pure-Go 2× `inspect` zoom-crop, and macOS/Linux fixes (`#7`–`#10`). |
| **`v0.2.0` – `v0.4.2`** | Unified multi-process launcher (`ADR-0004`), M1 Read-Only Tutor (`ADR-0002`), M1.5 Controlled Execution & `SafetyBroker` (`ADR-0003`), native AX/UIA observation (`ADR-0005`), SQLite WAL + VFS, 8-language native UI, and Apple Developer ID signing & notarization pipeline. |

---

## Upcoming Milestones (`v0.11` → `v1.0`)

### `v0.11` — Production Windows Signing, Deeper Real-Time Benchmark Coverage & Context Memory (`P1`)

| Priority | Feature | User Value | Architectural Guardrail |
| :---: | :--- | :--- | :--- |
| **P1** | **SignPath Foundation Production Code Signing** | Ship production-signed Windows `.msix` and `-portable.zip` releases with zero SmartScreen warnings. | Enable `vars.SIGNPATH_RELEASE_SIGNING_READY=true` only after certificate import & policy approval ([CODE_SIGNING_POLICY.md](CODE_SIGNING_POLICY.md)). |
| **P1** | **Task-Scoped Desktop Context Memory** | Recall active task goals, completed steps, and app state within explicitly authorized sessions without ever becoming an always-on screen recorder. | Extends zero-free-text `SessionLedger` with opt-in local encrypted TTL storage; sensitive windows & raw screenshots/audio stay excluded by default. |
| **P1** | **Expanded `Skydive-Arena` & Multi-OS Eval Suite** | Broaden automated `tools/dive-eval` coverage across macOS, Windows, and Linux Wayland/X11 while tracking live voice-assisted `C2 studio` & long-horizon `E2 desk` consistency. | Preserves zero DOM/CDP black-box execution, zero vendored third-party assets, and `arena.RedactSecrets` report hygiene. |

---

### `v0.12` — Opaque Zero-Cursor Controls, Linux AT-SPI2 & Developer SDK (`P1`)

| Priority | Feature | User Value | Architectural Guardrail |
| :---: | :--- | :--- | :--- |
| **P1** | **Opaque Observer-Issued `ActionPressRef` & Linux AT-SPI2** | Click native buttons/menus/Electron controls via AX/UIA without hijacking the cursor, and add structured element-tree grounding + password-field detection on Linux (GNOME / KDE / Wayland+X11). | Never accept raw model `TargetName` strings in Executor; exclude List/Tree items from blind `InvokePattern`; keep write calls strictly inside `internal/executor` (AST Gate 2b). |
| **P1** | **Adaptive `Before / After` Verification & `Region Follow`** | Automatically verify post-step visual changes and anchor guidance annotations to moving windows across Desktop Skills sessions. | Strictly read-only M1 observation; respects privacy exclusions and self-pollution guards. |
| **P1** | **Public `Dive Runtime` Go SDK & Expanded MCP Ecosystem** | Let external AI harnesses and custom apps embed the exact same safe, cross-platform perception, annotation, and controlled-execution runtime. | Inherits `SafetyBroker`, `TargetVerifier`, OS/HMAC IPC identity verification, and `RedactUserHomePath` boundaries unchanged. |

---

### `v1.0` — Stable Cross-Platform Release (`P1` / `P2`)

- Cross-platform quality certification across all 6 release targets (`darwin`, `windows`, `linux` × `arm64`/`amd64`).
- Stable `SKILL.md`, `Dive Runtime`, and MCP 2.0 contracts with third-party security audit.
- Complete package distribution: Microsoft Store, Mac App Store, Homebrew Cask, WinGet, Scoop, Flathub, AUR, AppImage, and Sigstore build provenance attestations.
