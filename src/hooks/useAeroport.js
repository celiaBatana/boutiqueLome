import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, increment } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { useCollection } from './useFirebase'

// Collections totalement séparées de la boutique classique
export const AERO = {
  PRODUITS: 'aeroport_produits',
  VENTES:   'aeroport_ventes',
  DEPENSES: 'aeroport_depenses',
}

export function useAeroProduits() {
  const { data, loading } = useCollection(AERO.PRODUITS, 'createdAt')
  const produits = [...data].sort((a, b) => (a.nom || '').localeCompare(b.nom || '', 'fr'))
  const addProduit = (p) => addDoc(collection(db, AERO.PRODUITS), {
    nom: p.nom.trim(), stock: Number(p.stock) || 0, prix: Number(p.prix) || 0, createdAt: serverTimestamp(),
  })
  const updateProduit = (id, data) => updateDoc(doc(db, AERO.PRODUITS, id), data)
  const deleteProduit = (id) => deleteDoc(doc(db, AERO.PRODUITS, id))
  return { produits, loading, addProduit, updateProduit, deleteProduit }
}

export function useAeroVentes() {
  const { data, loading } = useCollection(AERO.VENTES, 'createdAt')
  // vente + mise à jour atomique du stock
  const addVente = async (v) => {
    await addDoc(collection(db, AERO.VENTES), { ...v, createdAt: serverTimestamp() })
    if (v.prodId) await updateDoc(doc(db, AERO.PRODUITS, v.prodId), { stock: increment(-v.qty) })
  }
  const deleteVente = async (v, restoreStock) => {
    await deleteDoc(doc(db, AERO.VENTES, v.id))
    if (restoreStock && v.prodId) {
      try { await updateDoc(doc(db, AERO.PRODUITS, v.prodId), { stock: increment(v.qty) }) } catch (e) { /* produit supprimé */ }
    }
  }
  return { ventes: data, loading, addVente, deleteVente }
}

export function useAeroDepenses() {
  const { data, loading } = useCollection(AERO.DEPENSES, 'createdAt')
  const addDepense = (d) => addDoc(collection(db, AERO.DEPENSES), {
    ...d, montant: Number(d.montant) || 0, createdAt: serverTimestamp(),
  })
  const deleteDepense = (id) => deleteDoc(doc(db, AERO.DEPENSES, id))
  return { depenses: data, loading, addDepense, deleteDepense }
}
