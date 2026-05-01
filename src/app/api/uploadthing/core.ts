import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const ourFileRouter = {
  projectFiles: f({
    image: {
      maxFileSize: "16MB",
      maxFileCount: 20
    },
    pdf: {
      maxFileSize: "32MB",
      maxFileCount: 10
    },
    blob: {
      maxFileSize: "64MB",
      maxFileCount: 5
    }
  })
    .middleware(async () => {
      return {
        uploadedAt: new Date().toISOString()
      };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      return {
        name: file.name,
        url: file.ufsUrl,
        key: file.key,
        uploadedAt: metadata.uploadedAt
      };
    })
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;

