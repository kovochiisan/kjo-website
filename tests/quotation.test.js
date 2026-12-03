import { test } from "node:test";
import assert from "node:assert/strict";
import { services, filterServices } from "../src/data/services.js";
import { quotationErrors, buildQuotation } from "../src/lib/quotation.js";

const example = { name: "Sample Customer", email: "customer@example.com", service: "printing", quantity: "100", specifications: "A4", deadline: "2027-01-15", artwork: "Ready to print", message: "Please provide a quote." };
test("all original service categories are available", () => { assert.equal(services.length, 8); assert.equal(new Set(services.map(s => s.id)).size, 8); });
test("service filtering combines search and category", () => { assert.equal(filterServices("design").length, 2); assert.deepEqual(filterServices("all", "product labels").map(s=>s.id), ["packaging"]); assert.equal(filterServices("design", "signage").length, 0); });
test("quotation validates required inputs and positive integer quantities", () => { assert.deepEqual(quotationErrors(example), {}); assert.ok(quotationErrors({...example, quantity:"0"}).quantity); assert.ok(quotationErrors({...example, quantity:"1.5"}).quantity); assert.ok(quotationErrors({...example, service:"unknown"}).service); assert.ok(quotationErrors({...example, email:"bad"}).email); });
test("quotation includes selected service and specifications without claiming submission", () => { const draft = buildQuotation(example); assert.match(draft, /Digital & Offset Printing/); assert.match(draft, /Quantity: 100/); assert.match(draft, /Specifications: A4/); assert.match(draft, /Please confirm availability, pricing and turnaround time/); });
test("optional fields and other service are supported", () => { const draft = buildQuotation({...example, service:"other", quantity:"", specifications:"", deadline:"", artwork:""}); assert.match(draft,/Other \/ Not sure/); assert.match(draft,/Quantity: To be discussed/); assert.throws(()=>buildQuotation({...example,name:" "}),/required inquiry fields/); });
