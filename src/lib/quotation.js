import { services } from "../data/services.js";
const clean = value => String(value ?? "").trim();
export function quotationErrors(data) {
  const errors = {};
  if (!clean(data.name)) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(data.email))) errors.email = "Enter a valid email address.";
  if (!services.some(service => service.id === data.service) && data.service !== "other") errors.service = "Select a service.";
  if (clean(data.quantity) && (!/^\d+$/.test(clean(data.quantity)) || Number(data.quantity) < 1 || Number(data.quantity) > 10000000)) errors.quantity = "Enter a whole quantity from 1 to 10,000,000.";
  if (!clean(data.message)) errors.message = "Describe your project.";
  return errors;
}
export function buildQuotation(data) {
  if (Object.keys(quotationErrors(data)).length) throw new Error("Complete the required inquiry fields.");
  const service = services.find(item => item.id === data.service)?.title ?? "Other / Not sure";
  return [
    "KJO — Request for Quotation",
    "",
    "Name: " + clean(data.name),
    "Email: " + clean(data.email),
    "Service: " + service,
    "Quantity: " + (clean(data.quantity) || "To be discussed"),
    "Specifications: " + (clean(data.specifications) || "To be discussed"),
    "Artwork: " + (clean(data.artwork) || "To be discussed"),
    "Preferred deadline: " + (clean(data.deadline) || "Flexible / To be discussed"),
    "",
    "Project details:",
    clean(data.message),
    "",
    "Please confirm availability, pricing and turnaround time."
  ].join("\n");
}
