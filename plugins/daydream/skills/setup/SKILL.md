---
name: setup
description: Set up Daydream Cloud reviews for a repository - connect the Daydream MCP server, sign in, install the Daydream GitHub App and check readiness. Use on first use of the Daydream plugin, or when a Daydream tool says to sign in, that the account isn't admitted, or that the GitHub App isn't installed.
argument-hint: "[owner/repo]"
allowed-tools: Bash(git remote get-url:*), mcp__plugin_daydream_daydream__daydream_status, mcp__plugin_daydream_daydream__check_review_readiness, mcp__plugin_daydream_daydream__list_repositories
---

# Set up Daydream Cloud

Walk the user through each step that is still missing, in order, and stop at the first one only they can do. Every step that grants access is theirs: send them the link and wait. Never ask for a password, token or code in the chat, never sign in or approve anything on their behalf, and never look for a way around an owner's approval.

## 1. Connect the MCP server

The plugin adds a remote MCP server named `daydream` at `https://daydream.tools/mcp`. Until the user signs in to it, its tools (`daydream_status`, `check_review_readiness` and the rest) don't exist in this session. You can't open the sign-in window yourself: only the user can start it.

Look for `daydream_status` among the client's available tools, including deferred tools. In Hermes, the names start with `mcp__daydream__`. If the tool is missing, stop and give just the sign-in instruction for the user's client.

- **Claude Code**: "Run `/mcp`, choose **plugin:daydream:daydream** and choose **Authenticate**. A browser window opens to sign in to Daydream. Then run this again." From a terminal, `claude mcp login plugin:daydream:daydream` does the same (add `--no-browser` over SSH).
- **Codex**: "Run `codex mcp login daydream` in a terminal (add `--no-browser` over SSH). A browser window opens to sign in to Daydream. Then start a new session and run this again."
- **Hermes**: "Run `hermes mcp login daydream` in a terminal with the plugin enabled in the same profile. Finish signing in through your browser, then start a new Hermes session and run `/daydream:setup` again."
- **Antigravity**: "Open `/plugin`, expand **daydream** under **Installed**, and choose **Sign in** (or open `/mcp`, select **daydream**, and choose **Authenticate**). Finish signing in through your browser, then run this again."
- **Other MCP clients**: "Sign in to the `daydream` MCP server (`https://daydream.tools/mcp`) in your client (for example `opencode mcp auth daydream` or `pi mcp login daydream`), start a new session if needed, and run this again."

Don't search for other ways to connect, retry, or wait. If the user hasn't used Daydream Cloud before, the sign-in page lets them sign in with GitHub.

In CI or any session with no browser, the server takes an API key instead. The user creates one with the **Reviews** scope in Daydream's Inference console (**API keys**, then **Can use**) and passes it as the `Authorization: Bearer` header, for example `claude mcp add --transport http daydream https://daydream.tools/mcp --header "Authorization: Bearer $DAYDREAM_API_KEY"`. Never ask for the key in the chat. A key works only on repositories its account owns.

## 2. Check the account

Call `daydream_status`. If the user declines a tool call, stop. Never change an approval setting or retry a denied call.

| Result | What it means | What to do |
| --- | --- | --- |
| `admitted: false` | Cloud is invite-only, and this account isn't admitted. | Tell the user they can join the waitlist at https://daydream.tools/ and stop. In the meantime, the open-source CLI reviews locally without an account: https://github.com/existential-birds/daydream |
| `github_linked: false` | Daydream has no live GitHub sign-in for this person. | Ask them to sign in once at https://daydream.tools/auth/sign-in with GitHub, then call `daydream_status` again. Signing out of every Daydream browser session also ends MCP access until they sign in again. |
| `admitted: true`, `github_linked: true` | Ready. | Go on. |

## 3. Install the GitHub App

Use the repository from the argument or `git remote get-url origin`. Without a checkout, call `list_repositories` and follow `next_page`. Ask if the choice is unclear. Call `check_review_readiness` with `owner/name`.

If it answers `installation-missing`, or `installation_connected` fails, the user installs the Daydream GitHub App on the account that owns the repository and connects it in https://daydream.tools/settings. GitHub decides who may install it:

- On a personal account, the user installs it.
- In an organization, only an organization owner can install it. If the user isn't an owner, GitHub sends the owner a request; the user has to wait for the owner to approve it. Say so plainly.

Repository selection and App permissions are managed in GitHub, not by you.

## 4. Turn reviews on and check credits

Each failed check carries a `fix` with the link to use. Pass it on as written.

- `reviews_enabled` fails: an account owner turns reviews on for the repository in https://daydream.tools/settings.
- `write_access` fails: requesting a review needs write access to the repository, as in the web app.
- `credits_available` fails: each review uses $1.00 of prepaid credits from the repository owner's account. A new account starts with free credits; when they run out, an owner adds credits at the billing link in `fix`. For an organization, only an owner can buy them.

## 5. Confirm

Call `check_review_readiness` again. When `ready` is `true`, tell the user, then continue with the plugin's `review` skill if they asked for a review.

Full guide: https://daydream.tools/docs/mcp
