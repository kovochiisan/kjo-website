import { services } from "../data/services.js";
export const MAX_LINES = 8;
export const MAX_FILES = 5;
export const MAX_FILE_BYTES = 20 * 1024 * 1024;
const clean = value => String(value ?? "").trim();
const validService = id => id === "other" || services.some(service => service.id === id);
export const serviceTitle = id => services.find(item => item.id === id)?.title ?? "Other / Not sure";
export const blankLine = (key, service = "") => ({ key, service, quantity:"", specifications:"", artwork:"" });
export function requestErrors(data, lines) {
  const errors = {};
  if (!clean(data.name)) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(data.email))) errors.email = "Enter a valid email address.";
  if (!Array.isArray(lines) || lines.length < 1 || lines.length > MAX_LINES) errors.lines = "Add 1 to 8 service lines.";
  else lines.forEach((line, index) => {
    if (!validService(line.service)) errors["service"+index] = "Select a service for item "+(index+1)+".";
    const quantity = clean(line.quantity);
    if (quantity && (!/^\d+$/.test(quantity) || Number(quantity)<1 || Number(quantity)>10000000)) errors["quantity"+index] = "Item "+(index+1)+": enter a whole quantity from 1 to 10,000,000.";
  });
  if (!clean(data.message)) errors.message = "Describe your project.";
  return errors;
}
// Only names and sizes are kept. File contents never leave the browser or get read.
export function artworkManifest(files) {
  const accepted = [], rejected = [];
  for (const file of Array.from(files)) {
    const name = clean(file.name).replace(/[\r\n\t]/g," ").slice(0,180);
    if (!name || !/\.(pdf|png|jpe?g|webp|ai|eps|svg|psd|tiff?)$/i.test(name) || !Number.isFinite(file.size) || file.size < 0 || file.size > MAX_FILE_BYTES || accepted.length >= MAX_FILES) rejected.push(name || "Unnamed file");
    else accepted.push({ name, size: file.size });
  }
  return { accepted, rejected };
}
export function buildRequest(data, lines, artwork = []) {
  if (Object.keys(requestErrors(data, lines)).length) throw new Error("Complete the required request fields.");
  const parts = [
    "KJO — Request for Quotation",
    "Customer-prepared request • Not a confirmed quotation or order",
    "", "Name: "+clean(data.name), "Email: "+clean(data.email),
    "Preferred deadline: "+(clean(data.deadline)||"Flexible / To be discussed"), "",
    "Requested services ("+lines.length+")",
  ];
  lines.forEach((line,index)=>parts.push(
    "", (index+1)+". "+serviceTitle(line.service),
    "Quantity: "+(clean(line.quantity)||"To be discussed"),
    "Specifications: "+(clean(line.specifications)||"To be discussed"),
    "Artwork status: "+(clean(line.artwork)||"To be discussed")
  ));
  parts.push("", "Project details:", clean(data.message));
  if(artwork.length) {
    parts.push("", "Artwork references (filenames only; attach separately):");
    artwork.forEach(file=>parts.push("- "+file.name+" ("+Math.round(file.size/1024)+" KB)"));
  }
  parts.push("", "Please confirm availability, pricing and turnaround time.");
  return parts.join("\n");
}
