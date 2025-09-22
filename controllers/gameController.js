import * as gameQueries from "../db/gameQueries.js";

export async function gameStartPost(req, res) {
  if (req.body.start === true) {
    const image = await gameQueries.getImage();
    const answers = image.answers.reduce((obj, item) => {
      const coords = [item.left, item.right, item.top, item.bottom];
      obj[item.name] = coords;
      return obj;
    }, {});
    delete image.answers;
    const game = {
      image,
      startTime: new Date(),
      answers,
    };
    req.session.game = game;
    res.json({ message: "Added image and started game!" });
  } else {
    res.json({ message: "Game not started yet." });
  }
}

export function gameAnswerPost(req, res) {
  const userAnswer = req.body;
  const { choice, coords } = userAnswer;
  const [x, y] = coords;
  const { answers } = req.session.game;
  const answer = answers[choice];
  if (!answer) {
    throw Error("Invalid choice!");
  }
  if (
    x < Number(answer[0]) ||
    x > Number(answer[1]) ||
    y < Number(answer[2]) ||
    y > Number(answer[3])
  ) {
    res.json({ correct: false, message: "Incorrect answer." });
  } else {
    res.json({ correct: true, message: "Correct answer." });
  }
}
