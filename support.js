import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const form = document.getElementById("ticket-form");
const msg = document.getElementById("ticket-message");
const button = document.getElementById("ticket-submit");
const val = id => document.getElementById(id)?.value.trim() || "";

form?.addEventListener("submit", async event => {
  event.preventDefault();
  const digits = val("ticket-phone").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) { msg.textContent = "Please enter a valid mobile number."; return; }
  if (!form.reportValidity()) return;
  button.disabled = true; button.textContent = "Submitting…"; msg.textContent = "Sending your request securely…";
  const ticketId = "NSS-" + new Date().toISOString().slice(2,10).replaceAll("-", "") + "-" + Math.random().toString(36).slice(2,7).toUpperCase();
  try {
    await addDoc(collection(db, "supportTickets"), {
      ticketId, name: val("ticket-name"), phone: val("ticket-phone"), email: val("ticket-email"),
      product: val("ticket-product"), issueType: val("ticket-type"), priority: val("ticket-priority"),
      description: val("ticket-description"), status: "Open", adminReply: "", createdAt: serverTimestamp()
    });
    msg.textContent = "Ticket submitted successfully. Your reference is " + ticketId + ". Keep it for future communication.";
    form.reset(); button.textContent = "Ticket submitted ✓";
  } catch (error) {
    console.error("Support ticket submission failed:", error);
    msg.textContent = "Ticket could not be submitted. Please check the Firebase setup or contact us on WhatsApp.";
    button.disabled = false; button.textContent = "Submit support ticket ↗";
  }
});
if (!form) console.error("Support form not found. Check that support.html and support.js are in the repository root.");
