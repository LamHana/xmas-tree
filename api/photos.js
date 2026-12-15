import { createDeleteHandler, PHOTO_EXT } from "./_blob.js";

export default createDeleteHandler("photos/", PHOTO_EXT);
