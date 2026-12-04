"use client";
import {
  reviewDocumentKey,
  reviewDocumentText,
} from "../review-data/document-content";
/** Local fictional attachments only. Production scan, encrypted storage, signed access and retention are deferred. */
const databaseName = "rikuj-local-attachments-v1";
function database() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("files");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(new Error("Local Attachment Storage Is Unavailable"));
  });
}
export async function putLocalFile(key: string, file: Blob) {
  const db = await database();
  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction("files", "readwrite");
      transaction.objectStore("files").put(file, key);
      transaction.oncomplete = () => resolve();
      transaction.onerror = () =>
        reject(new Error("Unable To Save Attachment"));
      transaction.onabort = () =>
        reject(new Error("Attachment Save Was Interrupted"));
    });
  } finally {
    db.close();
  }
}
export async function getLocalFile(key: string) {
  if (key === reviewDocumentKey)
    return new Blob([reviewDocumentText], { type: "text/plain" });
  const db = await database();
  try {
    return await new Promise<Blob | undefined>((resolve, reject) => {
      const request = db
        .transaction("files", "readonly")
        .objectStore("files")
        .get(key);
      request.onsuccess = () => resolve(request.result as Blob | undefined);
      request.onerror = () => reject(new Error("Unable To Open Attachment"));
    });
  } finally {
    db.close();
  }
}
export const allowedDocumentTypes = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "text/plain",
] as const;
export function validateLocalFile(file: Pick<File, "name" | "type" | "size">) {
  if (!file.size) throw new Error("The File Is Empty");
  if (file.size > 5 * 1024 * 1024)
    throw new Error("Choose A File Smaller Than 5 MB");
  if (!(allowedDocumentTypes as readonly string[]).includes(file.type))
    throw new Error("Choose A PDF, PNG, JPEG Or Text File");
  if (!file.name.trim() || /[\u0000-\u001f]/.test(file.name))
    throw new Error("The File Name Is Invalid");
}

export async function hashLocalFile(blob: Blob) {
  return Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", await blob.arrayBuffer()),
    ),
    (value) => value.toString(16).padStart(2, "0"),
  ).join("");
}
