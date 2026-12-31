import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
const form = document.getElementById("ticket-form");
form?.addEventListener("submit", async event => {
  event.preventDefault();
  const msg=document.getElementById("ticket-message"), button=document.getElementById("ticket-submit");
  const val=id=>document.getElementById(id).value.trim(), phone=val("ticket-phone").replace(/[^0-9+]/g,"");
  if(phone.replace(/\D/g,"").length<10||phone.replace(/\D/g,"").length>13){msg.textContent="Please enter a valid mobile number.";return;}
  if(Object.values(firebaseConfig).some(v=>String(v).startsWith("PASTE_"))){msg.textContent="Support database setup is pending. Please contact us on WhatsApp for now.";return;}
  button.disabled=true;button.textContent="Submitting…";
  try{
    const app=initializeApp(firebaseConfig),db=getFirestore(app);
    const ticketId="NSS-"+new Date().toISOString().slice(2,10).replaceAll("-","")+"-"+Math.random().toString(36).slice(2,7).toUpperCase();
    await addDoc(collection(db,"supportTickets"),{ticketId,name:val("ticket-name"),phone,email:val("ticket-email"),product:val("ticket-product"),issueType:val("ticket-type"),priority:val("ticket-priority"),description:val("ticket-description"),status:"Open",adminReply:"",createdAt:serverTimestamp()});
    msg.textContent="Ticket submitted successfully. Your reference is "+ticketId+". Keep it for future communication.";
    form.reset();button.textContent="Ticket submitted ✓";
  }catch(error){console.error(error);msg.textContent="Submission failed. Please contact support on WhatsApp.";button.disabled=false;button.textContent="Submit support ticket ↗";}
});
