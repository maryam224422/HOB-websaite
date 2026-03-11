import { databases, DATABASE_ID, ID, Query } from "../appwriteConfig";

export const BILLBOARD_TAGS_COLLECTION = "billboard_tags";
export const BLOG_TAGS_COLLECTION = "blog_tags";
export const PRODUCT_TAGS_COLLECTION = "product_tags";

// Billboard tags
export const getBillboardTags = async () =>
  await databases.listDocuments(DATABASE_ID, BILLBOARD_TAGS_COLLECTION, [
    Query.orderAsc("name"),
  ]);

export const createBillboardTag = async (name) =>
  await databases.createDocument(
    DATABASE_ID,
    BILLBOARD_TAGS_COLLECTION,
    ID.unique(),
    { name }
  );

export const updateBillboardTag = async (id, name) =>
  await databases.updateDocument(DATABASE_ID, BILLBOARD_TAGS_COLLECTION, id, {
    name,
  });

export const deleteBillboardTag = async (id) =>
  await databases.deleteDocument(DATABASE_ID, BILLBOARD_TAGS_COLLECTION, id);

// Blog tags
export const getBlogTags = async () =>
  await databases.listDocuments(DATABASE_ID, BLOG_TAGS_COLLECTION, [
    Query.orderAsc("name"),
  ]);

export const createBlogTag = async (name) =>
  await databases.createDocument(
    DATABASE_ID,
    BLOG_TAGS_COLLECTION,
    ID.unique(),
    { name }
  );

export const updateBlogTag = async (id, name) =>
  await databases.updateDocument(DATABASE_ID, BLOG_TAGS_COLLECTION, id, {
    name,
  });

export const deleteBlogTag = async (id) =>
  await databases.deleteDocument(DATABASE_ID, BLOG_TAGS_COLLECTION, id);

// Product tags
export const getProductTags = async () =>
  await databases.listDocuments(DATABASE_ID, PRODUCT_TAGS_COLLECTION, [
    Query.orderAsc("name"),
  ]);

export const createProductTag = async (name) =>
  await databases.createDocument(
    DATABASE_ID,
    PRODUCT_TAGS_COLLECTION,
    ID.unique(),
    { name }
  );

export const updateProductTag = async (id, name) =>
  await databases.updateDocument(DATABASE_ID, PRODUCT_TAGS_COLLECTION, id, {
    name,
  });

export const deleteProductTag = async (id) =>
  await databases.deleteDocument(DATABASE_ID, PRODUCT_TAGS_COLLECTION, id);
