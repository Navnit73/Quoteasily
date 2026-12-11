// How-to text for the "?" button in the header. One entry per screen; describe only what the screen really does.
export type Help = { title: string; intro: string; steps: string[]; tips?: string[] };

const ID = "[a-f0-9]{24}";

const HELP: [RegExp, Help][] = [
  [/^\/dashboard$/, {
    title: "Dashboard",
    intro: "Where your quotes stand today, and what to chase next.",
    steps: [
      "Getting started walks you through the whole flow: logo, prices, customer, quote, send, invoice. Each step ticks off when you do it, and the list goes away once all are done or you tap Hide.",
      "Open pipeline is the total of quotes you sent that the customer hasn't answered yet.",
      "Viewed means the customer opened the link but hasn't accepted or declined. These are the best ones to follow up on.",
      "Win rate counts accepted quotes out of all quotes the customer decided on.",
      "Tap any card or status row to open that list of quotes.",
      "Recent activity shows the latest quote events. Tap one to open the quote.",
    ],
    tips: ["Start a new quote any time with New quote in the sidebar, or the + button on your phone."],
  }],
  [/^\/quotes$/, {
    title: "Quotes",
    intro: "Every quote you've written, newest first.",
    steps: [
      "Search by quote title or number.",
      "Use the status chips (Draft, Sent, Viewed, Accepted, Declined, Expired) to narrow the list.",
      "Tap a quote to open it in the builder.",
      "Tap New quote to start a blank quote or one from a template.",
    ],
  }],
  [/^\/quotes\/new$/, {
    title: "New quote",
    intro: "Pick how to start. You can change everything afterwards.",
    steps: [
      "Blank quote starts empty. Add lines from your price book or type your own.",
      "From a template starts with sections, lines and terms already filled in.",
      "The quote opens in the builder and saves automatically as you type.",
    ],
  }],
  [new RegExp(`^/quotes/${ID}$`), {
    title: "Quote builder",
    intro: "Build the quote, check the price, then send it. Every change saves on its own.",
    steps: [
      "Fill in the quote title and pick the customer at the top.",
      "Tap Add item to add from your price book, an assembly, or a custom line.",
      "Quantities accept math, like 12*10 for a 12 by 10 room.",
      "Open a line to change its cost, markup, unit and tax, add a note for the customer, attach photos or mark it as an optional add-on.",
      "Use Add section to group lines (for example Demo, Install, Cleanup). Drag lines to reorder them.",
      "The totals bar shows subtotal, tax, discount, deposit and your margin. Tap it to edit tax, discount and deposit.",
      "Tap Preview to check the PDF, then Send to email the quote or share the customer link by text, WhatsApp or copy.",
      "Offer options lets the customer pick between versions, for example good, better and best. Each option has its own lines; tax, discount and deposit are shared.",
      "Once the customer accepts, tap Create invoice to bill for exactly what they accepted.",
    ],
    tips: [
      "Internal notes are never shown to the customer.",
      "If the quote was changed in another tab or device, the builder stops saving and asks you to reload, so nothing gets overwritten.",
      "Changing the scope or price of an accepted quote clears the acceptance and sets it back to Sent.",
      "If the customer hasn't answered, they get an automatic reminder 3 and 7 days after you send. Turn this off in Business & branding.",
    ],
  }],
  [new RegExp(`^/quotes/${ID}/preview$`), {
    title: "PDF preview",
    intro: "Exactly what your customer gets as a PDF.",
    steps: [
      "Switch between the Classic, Modern and Compact layouts.",
      "Download the PDF to print it or attach it yourself.",
      "Go back to the quote to make changes. The preview updates from the saved quote.",
    ],
  }],
  [new RegExp(`^/quotes/${ID}/activity$`), {
    title: "Quote activity",
    intro: "Everything that happened to this quote, in order.",
    steps: [
      "See when the quote was created, sent, viewed, accepted or declined.",
      "When the customer accepts, the acceptance record shows who signed, when, and from which device and IP address.",
      "Customer comments sent from the quote page appear here too.",
    ],
  }],
  [/^\/invoices$/, {
    title: "Invoices",
    intro: "Bills for the jobs your customers accepted. Payments happen outside the app; you record them here.",
    steps: [
      "Open an accepted quote and tap Create invoice. It copies exactly what the customer accepted, including the add-ons they ticked.",
      "Use the chips to see invoices that are not sent, unpaid, partly paid or paid.",
      "Tap an invoice to record payments or email it to your customer.",
    ],
  }],
  [new RegExp(`^/invoices/${ID}$`), {
    title: "Invoice",
    intro: "One invoice: what's owed, what's been paid, and sending it.",
    steps: [
      "Send invoice emails the PDF to your customer. Replies come to your business email.",
      "When your customer pays you (cash, check, card, bank transfer), tap Record payment with the amount and date. Fill balance enters the full amount owed.",
      "The status moves to Partly paid, then Paid, and the quote is marked paid too.",
      "Download the PDF any time, for example to print it.",
    ],
    tips: [
      "QuoteEasily never takes payments. Customers pay you directly.",
      "Recorded a payment by mistake? Owners and admins can remove it from the list.",
      "Void an invoice that has no payments to cancel it. The quote goes back to accepted so you can invoice it again.",
    ],
  }],
  [/^\/reports$/, {
    title: "Reports",
    intro: "How your quotes turn into work and money. For owners and admins.",
    steps: [
      "Pick a period at the top: last 30 or 90 days, this year or the last 12 months.",
      "Quotes sent and win rate show how many quotes you send and how many customers say yes. Won and Collected show the money.",
      "The chart shows won revenue for each of the last 12 months. Hover or tap a column for its amount, or open Show as table.",
      "Invoices shows what customers still owe and how much of it is past due. By person compares your team.",
    ],
    tips: ["Win rate counts only quotes the customer accepted or declined in the period."],
  }],
  [/^\/customers$/, {
    title: "Customers",
    intro: "The people and companies you quote for.",
    steps: [
      "Search by name, email, phone or company.",
      "Tap Add customer to save someone new. You can also add customers right from the quote builder.",
      "Tap a customer to see their details and every quote you've sent them.",
    ],
  }],
  [new RegExp(`^/customers/${ID}$`), {
    title: "Customer",
    intro: "One customer's details and their quotes.",
    steps: [
      "Edit contact details and the address, then tap Save customer.",
      "Notes are private and never shown to the customer.",
      "Tap New quote to start a quote for this customer.",
      "Delete customer removes them for good.",
    ],
  }],
  [/^\/price-book$/, {
    title: "Price book",
    intro: "Your materials, labor and services, with what they cost you and what you charge.",
    steps: [
      "Tap Add item and set the name, unit and your cost. Then enter either a markup or a sell price, and the other one updates.",
      "Mark items as taxable or not, and group them by category.",
      "Turn off Active to hide an item from quote search without deleting it.",
      "Import CSV adds many items at once. Use the columns name, unit, unitCost, unitPrice, taxable and category.",
      "Export CSV downloads your whole price book.",
    ],
    tips: ["Changing a price here doesn't change quotes you already wrote."],
  }],
  [/^\/assemblies$/, {
    title: "Assemblies",
    intro: "Bundles of lines you often quote together.",
    steps: [
      "Tap an assembly to see the lines inside it.",
      "In the quote builder, tap Add item, then Assemblies, to add all its lines in one go.",
    ],
    tips: ["Assemblies come with your trade pack. Building your own is coming in a later update."],
  }],
  [/^\/templates$/, {
    title: "Templates",
    intro: "Ready-made quotes with sections, lines and terms already filled in.",
    steps: [
      "Look through the templates that came with your trade pack.",
      "Tap New quote, then From a template, to start a quote from one.",
    ],
  }],
  [/^\/settings\/business$/, {
    title: "Business & branding",
    intro: "What appears on every quote, and the defaults new quotes start with.",
    steps: [
      "Business: your name, phone, the email customers reply to, address, license number and tax ID.",
      "Branding: upload your logo (PNG or JPG), pick a brand color and choose the default PDF layout.",
      "Quote defaults: tax rate, markup, deposit, how many days a quote stays valid, your standard terms, and automatic follow-ups.",
      "Tap Save settings when you're done.",
    ],
    tips: ["Only owners and admins can change these settings."],
  }],
  [/^\/settings\/team$/, {
    title: "Team",
    intro: "Who can use QuoteEasily for your business, and what each person can do.",
    steps: [
      "Enter someone's email, pick a role and tap Send invite. They get a link that works for 7 days, for that email only.",
      "Estimators build, send and invoice quotes. Viewers can look but not change anything. Admins can also manage the team and settings.",
      "Change someone's role or remove them from the list. Removing someone takes away their access right away.",
      "Quotes show who wrote them once you have more than one person, and Reports splits results by person.",
    ],
    tips: ["Only the owner can make someone an admin. The owner can't be removed.", "Someone on more than one team switches business from the profile menu."],
  }],
  [/^\/settings\/integrations$/, {
    title: "Integrations",
    intro: "Connect QuoteEasily to your accounting, calendar and other apps.",
    steps: [
      "QuickBooks Online: download the invoices or customers CSV, then in QuickBooks go to Settings, Import data and upload it.",
      "Calendar: create the calendar link and add it to Google, Apple or Outlook calendar to see quote expiry and invoice due dates.",
      "Webhooks: paste a URL (for example a Zapier Catch Hook), pick the events and add it. Use the send button to try it.",
    ],
    tips: ["Anyone with the calendar link can see those dates. Reset the link if it gets shared.", "Webhooks only go to public https addresses and are signed with the secret shown under the eye button."],
  }],
  [/^\/settings\/billing$/, {
    title: "Billing",
    intro: "Your plan, and what each plan includes.",
    steps: [
      "Free includes 10 quotes a month for one person. Pro adds unlimited quotes, automatic follow-ups, good / better / best options and invoices. Team adds up to 5 people, Reports and Integrations.",
      "Tap Upgrade to pay securely with Dodo Payments. Your plan changes as soon as the payment is confirmed, usually within a minute.",
      "Already paying? Switching between Pro and Team happens right away and the difference is prorated.",
      "Manage billing opens Dodo Payments, where you can update your card, download receipts or cancel.",
    ],
    tips: ["Only owners and admins can change the plan.", "After you cancel, your plan stays active until the end of the period you paid for, then moves to Free. Your quotes and data stay."],
  }],
  [/^\/settings\/[a-z-]+$/, {
    title: "Settings",
    intro: "Use the tabs to move between settings sections.",
    steps: [
      "Business & branding is where you set your details, logo and quote defaults.",
    ],
  }],
];

export const helpFor = (path: string) => HELP.find(([re]) => re.test(path))?.[1];
