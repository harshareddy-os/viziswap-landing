// All copy lives here, so it can be corrected after exploring the real app.
export const PLAY_URL = "https://play.google.com/store/apps/details?id=com.viziswap.app";

export const compare = [
  ["Gets lost in a bag or a drawer", "Lives in your phone"],
  ["Goes out of date when your role changes", "Update it once, and it stays current"],
  ["Someone has to type your number in", "One scan or tap on a link saves it"],
  ["Only one person ends up with a card", "Both people get a card"],
];

export const features = [
  { icon: "IdCard", title: "A card that is always current", text: "Edit your role, number or links once. Anyone with your card sees the update.", tone: "blue", span: 7, visual: "card" },
  { icon: "QrCode", title: "Share with a scan or a link", text: "Show a QR code in person, or send your card link in a chat or email.", tone: "sun", span: 5, visual: "qr" },
  { icon: "Repeat", title: "Swap both ways", text: "Receive a card and send yours back in the same moment.", tone: "blush", span: 4 },
  { icon: "Contact", title: "Contacts in one place", text: "Every card you receive is saved and easy to find after the event.", tone: "white", span: 4 },
  { icon: "Palette", title: "Looks like you", text: "Pick a colour and layout that suit your work.", tone: "white", span: 4 },
  { icon: "Leaf", title: "Nothing to print or lose", text: "No stacks of paper in your bag, and no card forgotten in a pocket.", tone: "ink", span: 12 },
];

export const steps = [
  { title: "Create your card", text: "Add your name, role, company and the links people should have.", screen: "Your card" },
  { title: "Share it", text: "Let someone scan your QR code, or send them your card link.", screen: "Share" },
  { title: "Swap and save", text: "They get your card, you get theirs, and both are saved in the app.", screen: "Contacts" },
];

export const uses = [
  ["Freelancers", "Put one link in a proposal instead of retyping your details every time."],
  ["Students and job seekers", "Hand a recruiter your details at a career fair, with no printing."],
  ["Sales and founders", "Swap at a conference booth and keep every lead in one place."],
  ["Event attendees", "Meet ten people, and still have all ten contacts the next morning."],
];
