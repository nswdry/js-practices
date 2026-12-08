import { parseArgs } from "node:util";

export class MemoApp {
  #repository;
  #selector;

  constructor(repository, selector) {
    this.#repository = repository;
    this.#selector = selector;
  }

  async run(args) {
    const options = {
      list: { type: "boolean", short: "l" },
      read: { type: "boolean", short: "r" },
      delete: { type: "boolean", short: "d" },
    };
    const result = parseArgs({ args: args, options: options });
    const values = result.values;

    if (values.list) {
      await this.#list();
    } else if (values.read) {
      await this.#read();
    } else if (values.delete) {
      await this.#delete();
    } else {
      await this.#add();
    }
  }

  async #add() {
    const content = await this.#readStdin();
    if (content.trim() === "") {
      return;
    }
    await this.#repository.create(content);
  }

  async #list() {
    const memos = await this.#repository.findAll();
    memos.forEach((memo) => console.log(memo.title));
  }

  async #readStdin() {
    process.stdin.setEncoding("utf8");
    let input = "";
    for await (const part of process.stdin) {
      input += part;
    }
    return input;
  }

  async #read() {
    const memo = await this.#selectMemo("メモを選択してください");
    if (memo) {
      console.log(memo.content);
    }
  }

  async #delete() {
    const memo = await this.#selectMemo("削除するメモを選択してください");
    if (memo) {
      await this.#repository.delete(memo.id);
      console.log(`「${memo.title}」を削除しました。`);
    }
  }

  async #selectMemo(message) {
    const memos = await this.#repository.findAll();
    if (memos.length === 0) {
      console.log("メモがありません。");
      return null;
    }
    return this.#selector.select(memos, message);
  }
}
