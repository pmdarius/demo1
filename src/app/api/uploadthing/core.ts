import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const uploadRouter = {
  productImage: f({ image: { maxFileSize: "4MB", maxFileCount: 8 } }).onUploadComplete(
    async ({ file }) => {
      return { url: file.ufsUrl };
    },
  ),
} satisfies FileRouter;

export type UploadRouter = typeof uploadRouter;
