import enquirer from "enquirer";

export class MemoSelector {
  async select(memos, message) {
    const choices = memos.map((memo) => {
      return { name: String(memo.id), message: memo.title };
    });
    const prompt = new enquirer.Select({
      name: "memoId",
      message: message,
      choices: choices,
    });

    try {
      const memoId = Number(await prompt.run());
      return memos.find((memo) => memo.id === memoId);
    } catch (error) {
      if (error === "") {
        return null;
      }
      throw error;
    }
  }
}
