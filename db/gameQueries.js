import prisma from "./prisma.js";

export async function getImage() {
  return await prisma.image.findFirst({
    include: {
      answers: {
        omit: { id: true, imageId: true },
      },
    },
  });
}
