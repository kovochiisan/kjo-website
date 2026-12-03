// The eight existing service categories; examples are inquiry prompts, not confirmed specifications.
export const services = [
  { id: "printing", title: "Digital & Offset Printing", group: "print", description: "Discuss printed materials, paper choices, quantities and finishing requirements.", prompt: "Paper or stock, size, color and finish" },
  { id: "marketing-print", title: "Business Cards, Flyers, Posters", group: "print", description: "Plan promotional print materials for businesses, campaigns and events.", prompt: "Item type, dimensions, quantity and sides" },
  { id: "signage", title: "Signages & Advertising Materials", group: "signage", description: "Discuss signage and advertising requirements for your space or campaign.", prompt: "Dimensions, placement, material and indoor/outdoor use" },
  { id: "custom", title: "Custom Print Solutions", group: "print", description: "Describe your custom printing project and the result you need.", prompt: "Product, dimensions, material and finish" },
  { id: "design", title: "Graphic Design Support", group: "design", description: "Request design assistance for artwork, layouts and print preparation.", prompt: "Deliverables, size, artwork status and design brief" },
  { id: "branding", title: "Branding & Marketing Consultation", group: "design", description: "Discuss visual identity and promotional material requirements.", prompt: "Business, audience, goals and materials needed" },
  { id: "packaging", title: "Packaging & Product Labels", group: "print", description: "Plan product labels and packaging artwork for your requirements.", prompt: "Product, dimensions, material and quantity" },
  { id: "events", title: "Event & Promotional Materials", group: "signage", description: "Discuss materials for an upcoming event or promotion.", prompt: "Event type, date, items, dimensions and quantity" },
];
export const groups = [{ id: "all", label: "All Services" }, { id: "print", label: "Printing" }, { id: "signage", label: "Signage & Events" }, { id: "design", label: "Design & Branding" }];
export function filterServices(group = "all", query = "", catalog = services) {
  const needle = query.trim().toLowerCase();
  return catalog.filter(s => (group === "all" || s.group === group) && (!needle || [s.title, s.description, s.prompt].some(value => value.toLowerCase().includes(needle))));
}
