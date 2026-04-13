# NatWest AI Assistant Demo

A mockup of the NatWest banking app with an integrated AI assistant bar.

## How to run

Simply open `index.html` in any modern web browser — no server or installation needed.

## Features

### AI Assistant Bar
- Sits at the top of the home screen, just below the status bar
- Tap/click it to open the AI chat panel

### What the AI can do
| You can say... | What happens |
|---|---|
| "Show my transactions from last week" | Opens a transaction list for last week |
| "Show transactions from last month" | Opens last month's transaction list |
| "Show transactions from today" | Opens today's transactions |
| "Send money to someone" | Opens the payee selection modal |
| "What is my balance?" | Displays your account balance |
| "Show my spending insights" | Shows a spending category breakdown |
| "What are my account details?" | Displays sort code & account number |
| "What can you do?" | Lists all capabilities |

### Send Money Flow
1. AI opens the payee selector
2. Select a contact or add a new one
3. Enter an amount and reference
4. Confirm — a success toast appears

### Privacy
All account numbers, sort codes, and balances are masked with zeros as requested.

## Files
- `index.html` — Main app structure
- `style.css` — All styles
- `app.js` — AI logic and interactions
