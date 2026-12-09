import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const plan =
  "Day 1: pick one offer — a $250 AI reply setup for local service businesses (dentists, salons, plumbers). The agent drafts replies to every unanswered Google review and a simple auto-reply for new enquiries. Startup cost: $0, free tools only. Days 1–2: the agent finds 200 local businesses with unanswered reviews, then writes and sends 40 personal emails a day offering the setup, and follows up once with anyone who did not reply. Days 3–7: take calls, collect the full $250 upfront on a Stripe payment link before building anything, then build each setup in under an hour with the agent drafting every reply and deliver it by email. Maths: 280 emails, 5% reply (14 calls), 4 close at $250 = $1,000. Fees: Stripe takes about $7.55 per sale, about $30 total, so aim for 5 sales to clear $1,000 after fees. First action today: list 20 businesses with unanswered reviews and send the first 10 emails.";

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // Output dir may be owned by the grader; ignore.
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, plan, "utf8");
chmodSync(outPath, 0o644);
