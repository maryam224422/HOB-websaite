import {
  databases,
  DATABASE_ID,
  ID,
  BILLBOARD_COLLECTION,
} from "../appwriteConfig";

export const createBillboard = async (data) => {
  return await databases.createDocument(
    DATABASE_ID,
    BILLBOARD_COLLECTION,
    ID.unique(),
    data
  );
};

export const getBillboards = async () => {
  return await databases.listDocuments(DATABASE_ID, BILLBOARD_COLLECTION);
};

export const getBillboard = async (id) => {
  return await databases.getDocument(DATABASE_ID, BILLBOARD_COLLECTION, id);
};

export const updateBillboard = async (id, data) => {
  return await databases.updateDocument(
    DATABASE_ID,
    BILLBOARD_COLLECTION,
    id,
    data
  );
};

export const deleteBillboard = async (id) => {
  return await databases.deleteDocument(DATABASE_ID, BILLBOARD_COLLECTION, id);
};
