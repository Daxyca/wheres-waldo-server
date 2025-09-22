import * as gameQueries from "../db/gameQueries.js";

export async function gameStartPost(req, res) {
  if (req.body.start === true) {
    const image = await gameQueries.getImage();
    const answers = image.answers.reduce((obj, item) => {
      const coords = [item.left, item.right, item.top, item.bottom];
      obj[item.name] = coords;
      return obj;
    }, {});
    const answersCount = image.answers.length;
    delete image.answers;
    const game = {
      image,
      startTime: new Date(),
      answers,
      done: [],
      answersCount,
    };
    req.session.game = game;
    res.json({ start: true, message: "Game started!" });
  } else {
    res.json({ start: false, message: "Game not started." });
  }
}

export function gameAnswerPost(req, res) {
  const game = req.session.game;
  if (game.score) {
    return res.json({ end: true, message: "Game already ended!" });
  }
  const userAnswer = req.body;
  const { choice, coords } = userAnswer;
  const [x, y] = coords;
  const answer = game.answers[choice];
  if (!answer) {
    throw Error("Invalid choice!");
  }

  if (game.done.includes(choice)) {
    res.json({ duplicate: true, message: "Duplicate answer." });
  } else if (
    x < Number(answer[0]) ||
    x > Number(answer[1]) ||
    y < Number(answer[2]) ||
    y > Number(answer[3])
  ) {
    res.json({ correct: false, message: "Incorrect answer." });
  } else {
    game.done.push(choice);
    if (game.done.length === game.answersCount) {
      const score = (new Date() - new Date(game.startTime)) / 1000 + "s";
      res.json({
        correct: true,
        end: true,
        message: "Game ended.",
        score,
      });
      game.score = score;
    } else {
      res.json({ correct: true, message: "Correct answer." });
    }
  }
}
