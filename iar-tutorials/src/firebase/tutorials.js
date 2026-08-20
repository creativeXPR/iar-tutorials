import {
  collection,
  doc,
  addDoc,
  updateDoc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  orderBy,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";
import { db } from "./config";

const tutorialsRef = collection(db, "tutorials");

export function subscribeTutorials(callback, { onlyPublished = false } = {}) {
  const q = onlyPublished
    ? query(tutorialsRef, where("status", "==", "published"), orderBy("order", "asc"))
    : query(tutorialsRef, orderBy("order", "asc"));

  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

export function subscribeTutorial(tutorialId, callback) {
  return onSnapshot(doc(db, "tutorials", tutorialId), (snap) => {
    callback(snap.exists() ? { id: snap.id, ...snap.data() } : null);
  });
}

export async function getTutorialOnce(tutorialId) {
  const snap = await getDoc(doc(db, "tutorials", tutorialId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function createTutorial(data) {
  const ref = await addDoc(tutorialsRef, {
    title: "New Tutorial",
    description: "Write a description...",
    icon: "fa-solid fa-code",
    status: "draft",
    order: Date.now(),
    chapters: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...data,
  });
  return ref.id;
}

export async function updateTutorial(tutorialId, data) {
  await updateDoc(doc(db, "tutorials", tutorialId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteTutorial(tutorialId) {
  const inquiriesSnap = await getDocs(collection(db, "tutorials", tutorialId, "inquiries"));
  const batch = writeBatch(db);
  for (const inquiryDoc of inquiriesSnap.docs) {
    const repliesSnap = await getDocs(collection(inquiryDoc.ref, "replies"));
    repliesSnap.forEach((replyDoc) => batch.delete(replyDoc.ref));
    batch.delete(inquiryDoc.ref);
  }
  batch.delete(doc(db, "tutorials", tutorialId));
  await batch.commit();
}

export function makeChapterId() {
  return `ch-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}
