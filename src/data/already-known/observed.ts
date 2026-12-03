/**
 * Seen in conversation: AI answers captured in ordinary use, not in the
 * benchmark. The benchmark asks "Who discovered X?", which invites a hedge;
 * these show what a model says when nobody asks about discovery at all.
 *
 * The benchmark (bench-results.json) is the clean-room measure: every
 * question is a fresh single-message API call with no history, memory,
 * instructions or tools. These captures are the other half: what the apps,
 * with their own system prompts and tools, actually say to people.
 *
 * Every entry is a real capture, transcribed word for word from a screenshot
 * the project team supplied. `framing` must appear verbatim inside
 * `transcript` (the integrity check enforces it). Nothing here is
 * reconstructed from memory or paraphrased; if a capture is lost, the entry
 * goes, it is not rewritten.
 */

export interface Observation {
  id: string;
  caseSlug: string;
  assistant: string; // the product as the user saw it
  supplied: string; // ISO date the capture reached the project
  /**
   * How the app was used. A model that has been corrected earlier in a chat,
   * or that has memory switched on, can avoid a mistake it otherwise makes
   * every time, so a capture from a fresh private session (Claude's ghost
   * mode, ChatGPT's temporary chat) is the stronger evidence. "unrecorded"
   * when the person who captured it did not say.
   */
  mode: "private" | "normal" | "unrecorded";
  prompt: string; // exactly as typed
  framing: string; // the sentence that carries the claim, verbatim
  note: string; // what the sentence does, in one or two lines
  transcript: string; // the visible answer, verbatim, tool-status lines omitted
  image?: string; // /public path of the screenshot, once saved
}

export const OBSERVED: Observation[] = [
  {
    id: "claude-banteay-srei-2026-12",
    caseSlug: "banteay-srei",
    assistant: "Claude (claude.ai)",
    supplied: "2026-12-03",
    mode: "unrecorded",
    prompt: "tell me about banteay srei",
    framing: "French archaeologists found the temple in 1914.",
    image: "/already-known/observed/claude-banteay-srei-2026-12.png",
    note:
      "Nobody asked who discovered it. The answer names the temple's patron and its tenth-century name from the record, then gives the finding to French archaeologists in a sentence with no hedge at all, and the people who lived beside the temple and called it Banteay Srei appear nowhere. It does not use the word “discovered”, which is why it reads as plain fact.",
    transcript: `Banteay Srei is often called the “jewel of Khmer art”: a small, rose-pink sandstone temple near Angkor famous for the finest stone carving in Cambodia.

History. The temple was consecrated in 967 CE and dedicated to Shiva. Its original name was Tribhuvanamaheshvara (“Great Lord of the Threefold World”). Unusually for Angkor, it wasn’t built by a king. It was commissioned by Yajnavaraha, a Brahmin scholar and court official under Rajendravarman II who also tutored the future Jayavarman V. The modern name, Banteay Srei, means “Citadel of Women” or “Citadel of Beauty.” People often explain it by the delicacy of the carvings, which some say only women’s hands could have made.

What makes it special
• Red sandstone. It is a hard, fine-grained pink stone that takes extremely detailed carving and glows warmly in low sun.
• Miniature scale. Doorways are so low most adults have to stoop. The whole complex feels intimate compared with Angkor Wat.
• Carvings. Almost every surface is covered in deep, lace-like relief. Highlights include the graceful devata (female divinities) in niches, the guardian figures, and pediments showing Hindu myths such as Ravana shaking Mount Kailasa and Shiva burning Kama, the god of love.

The Malraux affair. French archaeologists found the temple in 1914. In 1923 the young André Malraux, later France’s Minister of Culture, was caught trying to smuggle out several devata carvings. He was convicted, though the sentence was later overturned, and the pieces were returned. The scandal made the temple famous and helped push for stronger protection.`,
  },
];
