import prisma from "./prisma.js";

async function main() {
  await prisma.score.deleteMany();
  await prisma.answer.deleteMany();
  await prisma.image.deleteMany();

  const initialImages = [
    {
      path: "images/dice.jpg",
      answers: [
        ["00", 0.146, 0.186, 0.176, 0.227],
        ["06", 0.55, 0.875, 0.6, 0.964],
        ["18", 0.763, 0.368, 0.8, 0.407],
        ["20", 0.372, 0.753, 0.418, 0.82],
        ["Wolf", 0.43, 0.48, 0.53, 0.62],
      ],
    },
  ];

  const image = await prisma.image.create({
    data: {
      path: initialImages[0].path,
    },
  });

  const initialAnswers = initialImages[0].answers.map((answer, index) => ({
    name: answer[0],
    left: answer[1],
    top: answer[2],
    right: answer[3],
    bottom: answer[4],
    imageId: image.id,
  }));

  const imageAnswers = await prisma.answer.createMany({
    data: initialAnswers,
  });

  const images = await prisma.image.findMany();
  const answers = await prisma.answer.findMany();
  const scores = await prisma.score.findMany();
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
