---
title: Expandable setup card
description: Put a shared endpoint and client-specific setup instructions in one expandable card.
template: standard
---

# Expandable setup card

Use this pattern when readers need one of several setup guides. Keep the shared endpoint and resources outside the tab panels so they stay available when the reader switches clients.

## MCP client setup

The entire tinted header is the native [accordion](~/src/components/accordion.md) trigger. “Setup guides” is a label, not a second button. This example starts open; omit `open` to start collapsed.

```html-no-indent
<details class="accordion accordion-icon-end border border-radius-xl background-color-primary-light" open>
	<summary class="align-items-center padding-inline-sm padding-inline-md-tablet inner-focus">
		<span class="accordion-header display-flex flex-wrap-wrap align-items-center gap-sm">
			<span class="display-flex align-items-center gap-sm">
				<span class="icon flex-shrink-0 font-size-xl color-primary" aria-hidden="true">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
						<rect x="1.75" y="3.75" width="20.5" height="16.5" rx="3" />
						<path d="m6 8 4 4-4 4m6 0h5" />
					</svg>
				</span>
				<span>
					<span class="display-block font-size-lg font-weight-semibold">Microsoft Learn MCP Server</span>
					<span class="display-block color-text-subtle">Connect your AI tool to Microsoft documentation.</span>
				</span>
			</span>
			<span class="tag border-radius-rounded margin-left-auto">Setup guides</span>
		</span>
	</summary>
	<div class="accordion-content background-color-body border-top border-radius-xl border-top-left-radius-none border-top-right-radius-none padding-sm padding-md-tablet">
		<p class="font-weight-semibold margin-bottom-xs">Server endpoint</p>
		<div data-copy-endpoint>
			<div class="display-flex flex-wrap-wrap align-items-center justify-content-space-between gap-xs background-color-body-medium border-radius padding-sm">
				<code class="word-break-break-word">https://learn.microsoft.com/api/mcp</code>
				<button class="button button-sm" type="button" aria-label="Copy server endpoint" hidden>Copy</button>
			</div>
			<p role="status" class="font-size-sm"></p>
		</div>

		<tab-container class="display-block margin-block-md">
			<div class="segmented-controls segmented-controls-underlined" slot="tablist-wrapper">
				<div class="segmented-control-list" role="tablist" aria-label="Setup guides by client">
					<button class="segmented-control" type="button" role="tab" id="learn-copilot" aria-controls="guide-copilot" aria-selected="true">Copilot CLI</button>
					<button class="segmented-control" type="button" role="tab" id="learn-vscode" aria-controls="guide-vscode">VS Code</button>
					<button class="segmented-control" type="button" role="tab" id="learn-claude-code" aria-controls="guide-claude-code">Claude Code</button>
					<button class="segmented-control" type="button" role="tab" id="learn-cursor" aria-controls="guide-cursor">Cursor</button>
					<button class="segmented-control" type="button" role="tab" id="learn-codex" aria-controls="guide-codex">Codex</button>
					<button class="segmented-control" type="button" role="tab" id="learn-claude" aria-controls="guide-claude">Claude</button>
				</div>
			</div>
			<div role="tabpanel" id="guide-copilot" aria-labelledby="learn-copilot" class="padding-block-sm">
				<p>In Copilot CLI, run <code>/plugin install microsoftdocs/mcp</code> to add the Microsoft Docs plugin.</p>
			</div>
			<div role="tabpanel" id="guide-vscode" aria-labelledby="learn-vscode" class="padding-block-sm">
				<p>In the VS Code Command Palette, run <strong>MCP: Add Server</strong>. Choose HTTP, paste the endpoint, and name the server <code>microsoft-learn</code>.</p>
			</div>
			<div role="tabpanel" id="guide-claude-code" aria-labelledby="learn-claude-code" class="padding-block-sm">
				<p>In a terminal, run <code class="word-break-break-word">claude mcp add --transport http microsoft-learn https://learn.microsoft.com/api/mcp</code>. In Claude Code, use <code>/mcp</code> to check the connection.</p>
			</div>
			<div role="tabpanel" id="guide-cursor" aria-labelledby="learn-cursor" class="padding-block-sm">
				<p>In Cursor's MCP settings, add a server to <code>mcpServers</code> named <code>microsoft-learn</code>. Set its <code>url</code> to the endpoint above.</p>
			</div>
			<div role="tabpanel" id="guide-codex" aria-labelledby="learn-codex" class="padding-block-sm">
				<p>In a terminal, run <code class="word-break-break-word">codex mcp add microsoft-learn --url https://learn.microsoft.com/api/mcp</code>. Use <code>codex mcp list</code> to confirm it was added.</p>
			</div>
			<div role="tabpanel" id="guide-claude" aria-labelledby="learn-claude" class="padding-block-sm">
				<p>In Claude's connector settings, add a custom connector named <code>Microsoft Learn</code> and paste the server endpoint.</p>
			</div>
		</tab-container>

		<div class="display-flex flex-wrap-wrap align-items-center gap-sm border-top padding-top-sm font-size-sm">
			<span class="font-weight-semibold">Resources</span>
			<a href="https://learn.microsoft.com/training/support/mcp">Server overview</a>
			<a href="https://learn.microsoft.com/training/support/mcp-get-started">Getting started</a>
		</div>
	</div>
</details>
```

Load `@microsoft/atlas-js` to register `<tab-container>`. Keep the [segmented controls](~/src/components/segmented-controls.md) and panels in matching order, and give each tab and panel a page-unique ID. Without JavaScript, the disclosure still opens and every guide is readable.

The Copy action is a site example, not an Atlas JS behavior. Wire it to copy the visible endpoint, show the result in the status region, and leave the URL selectable when clipboard access is unavailable.
