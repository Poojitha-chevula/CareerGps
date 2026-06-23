import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  getDocs,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../firebase/config';

export async function uploadResume(userId, file) {
  try {
    const storageRef = ref(
      storage,
      `resumes/${userId}/${Date.now()}_${file.name}`
    );

    await uploadBytes(storageRef, file);

    return await getDownloadURL(storageRef);
  } catch (err) {
    console.warn("Storage unavailable:", err);
    return null;
  }
}

export async function saveAnalysis(userId, analysisData) {
  const docRef = await addDoc(collection(db, 'analyses'), {
    userId,
    ...analysisData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function getUserAnalyses(userId) {
  const q = query(
    collection(db, 'analyses'),
    where('userId', '==', userId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
    createdAt:
      doc.data().createdAt?.toDate?.()?.toISOString() ||
      new Date().toISOString(),
  }));
}
