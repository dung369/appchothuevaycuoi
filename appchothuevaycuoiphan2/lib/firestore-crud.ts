import { db } from "./utils";
import {
  collection,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

// Generic CRUD helpers
export async function getAll(collectionName: string) {
  const querySnapshot = await getDocs(collection(db, collectionName));
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

export async function getById(collectionName: string, id: string) {
  const ref = doc(db, collectionName, id);
  const snap = await getDoc(ref);
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function add(collectionName: string, data: any) {
  const ref = await addDoc(collection(db, collectionName), data);
  return ref.id;
}

export async function update(collectionName: string, id: string, data: any) {
  const ref = doc(db, collectionName, id);
  await updateDoc(ref, data);
}

export async function remove(collectionName: string, id: string) {
  const ref = doc(db, collectionName, id);
  await deleteDoc(ref);
}

// Collection-specific helpers (optional)
export const getAllDresses = () => getAll("dresses");
export const getDressById = (id: string) => getById("dresses", id);
export const addDress = (data: any) => add("dresses", data);
export const updateDress = (id: string, data: any) =>
  update("dresses", id, data);
export const deleteDress = (id: string) => remove("dresses", id);

export const getAllComboOffers = () => getAll("comboOffers");
export const getComboOfferById = (id: string) => getById("comboOffers", id);
export const addComboOffer = (data: any) => add("comboOffers", data);
export const updateComboOffer = (id: string, data: any) =>
  update("comboOffers", id, data);
export const deleteComboOffer = (id: string) => remove("comboOffers", id);

export const getAllUsers = () => getAll("users");
export const getUserById = (id: string) => getById("users", id);
export const addUser = (data: any) => add("users", data);
export const updateUser = (id: string, data: any) => update("users", id, data);
export const deleteUser = (id: string) => remove("users", id);

export const getAllOrders = () => getAll("orders");
export const getOrderById = (id: string) => getById("orders", id);
export const addOrder = (data: any) => add("orders", data);
export const updateOrder = (id: string, data: any) =>
  update("orders", id, data);
export const deleteOrder = (id: string) => remove("orders", id);

export const getAllServices = () => getAll("services");
export const getAllStats = () => getAll("stats");
