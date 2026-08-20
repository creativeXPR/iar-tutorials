import {
  collection,
  doc,
  addDoc,
  setDoc,
  updateDoc,
  getDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./config";

// One inquiry thread per (tutorial, user) pair, keyed by the user's uid.
function inquiryRef(tutorialId, userId) {
  return doc(db, "tutorials", tutorialId, "inquiries", userId);
}

function repliesRef(tutorialId, inquiryId) {
  return collection(db, "tutorials", tutorialId, "inquiries", inquiryId, "replies");
}

export async function sendUserMessage(tutorialId, user, message) {
  const ref = inquiryRef(tutorialId, user.uid);
  const existing = await getDoc(ref);

  if (!existing.exists()) {
    await setDoc(ref, {
      userId: user.uid,
      userName: user.displayName || user.email || "Learner",
      userEmail: user.email || "",
      status: "open",
      lastMessage: message,
      lastMessageAt: serverTimestamp(),
      unreadByAdmin: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } else {
    await updateDoc(ref, {
      status: "open",
      lastMessage: message,
      lastMessageAt: serverTimestamp(),
      unreadByAdmin: true,
      updatedAt: serverTimestamp(),
    });
  }

  await addDoc(repliesRef(tutorialId, user.uid), {
    senderId: user.uid,
    senderRole: "user",
    message,
    createdAt: serverTimestamp(),
  });
}

export async function sendAdminReply(tutorialId, inquiryId, admin, message) {
  await addDoc(repliesRef(tutorialId, inquiryId), {
    senderId: admin.uid,
    senderRole: "admin",
    message,
    createdAt: serverTimestamp(),
  });

  await updateDoc(inquiryRef(tutorialId, inquiryId), {
    lastMessage: message,
    lastMessageAt: serverTimestamp(),
    unreadByAdmin: false,
    updatedAt: serverTimestamp(),
  });
}

export async function markInquiryRead(tutorialId, inquiryId) {
  await updateDoc(inquiryRef(tutorialId, inquiryId), { unreadByAdmin: false });
}

export function subscribeMyInquiry(tutorialId, userId, callback) {
  return onSnapshot(inquiryRef(tutorialId, userId), (snap) => {
    callback(snap.exists() ? { id: snap.id, ...snap.data() } : null);
  });
}

export function subscribeInquiries(tutorialId, callback) {
  const q = query(
    collection(db, "tutorials", tutorialId, "inquiries"),
    orderBy("lastMessageAt", "desc")
  );
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

export function subscribeReplies(tutorialId, inquiryId, callback) {
  const q = query(repliesRef(tutorialId, inquiryId), orderBy("createdAt", "asc"));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}
