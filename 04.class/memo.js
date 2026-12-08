#!/usr/bin/env node

import { MemoApp } from "./memo_app.js";
import { MemoRepository } from "./memo_repository.js";
import { MemoSelector } from "./memo_selector.js";

const repository = new MemoRepository();
const selector = new MemoSelector();
const app = new MemoApp(repository, selector);

await app.run(process.argv.slice(2));
