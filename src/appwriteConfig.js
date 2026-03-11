import { Client, Databases, Query, Storage, ID } from "appwrite";

const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1") // your endpoint
  .setProject("68ebbe62003e091d11d9");

export const databases = new Databases(client);
export const storage = new Storage(client); // ← ADD THIS

export const DATABASE_ID = "68ebc2dd001e7dd5406d";
export const USERS_COLLECTION = "users";
export const MODULES_COLLECTION = "modules";
export const ANALYTICS_COLLECTION = "analytics";
export const PRODUCTS_COLLECTION = "package";
export const ADMINS_COLLECTION = "admincollection"; // constants.js or in your appwrite file
export const BLOGS_COLLECTION = "nothfild";
export const BLOG_IMAGES_BUCKET = "69294c51001b6737a37e";
export const BILLBOARD_COLLECTION = "billboard";
export const PRODUCTSS_COLLECTION = "product";
export { ID, Query };
