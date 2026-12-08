import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import { Memo } from "./memo_item.js";

export class MemoRepository {
  async findAll() {
    const records = await this.#load();
    return records.map((record) => new Memo(record.id, record.content));
  }

  async create(content) {
    const records = await this.#load();
    const nextId =
      records.reduce((max, record) => Math.max(max, record.id), 0) + 1;
    const memo = new Memo(nextId, content);
    records.push(memo.toJSON());
    await this.#save(records);
    return memo;
  }

  async delete(id) {
    const records = await this.#load();
    await this.#save(records.filter((record) => record.id !== id));
  }

  async #load() {
    if (!existsSync("memos.json")) {
      await fs.writeFile("memos.json", "[]");
    }
    const json = await fs.readFile("memos.json", "utf8");
    return JSON.parse(json);
  }

  async #save(records) {
    await fs.writeFile("memos.json", JSON.stringify(records, null, 2));
  }
}
