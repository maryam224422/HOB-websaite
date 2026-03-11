// services/blogService.js
import {
  databases,
  DATABASE_ID,
  BLOGS_COLLECTION,
  Query,
  BLOG_IMAGES_BUCKET,
} from "../appwriteConfig";
import { ID } from "appwrite";

export const createBlog = async (blogData) => {
  return await databases.createDocument(
    DATABASE_ID,
    BLOGS_COLLECTION,
    ID.unique(),
    blogData
  );
};

export const getBlogs = async () => {
  return await databases.listDocuments(DATABASE_ID, BLOGS_COLLECTION, [
    Query.orderDesc("$createdAt"),
  ]);
};

export const getBlog = async (documentId) => {
  return await databases.getDocument(DATABASE_ID, BLOGS_COLLECTION, documentId);
};

export const updateBlog = async (documentId, blogData) => {
  return await databases.updateDocument(
    DATABASE_ID,
    BLOGS_COLLECTION,
    documentId,
    blogData
  );
};

export const deleteBlog = async (documentId, imageId) => {
  // Delete the document
  await databases.deleteDocument(DATABASE_ID, BLOGS_COLLECTION, documentId);

  // Delete the image from storage
  if (imageId) {
    await storage.deleteFile(BLOG_IMAGES_BUCKET, imageId);
  }

  return true;
};
