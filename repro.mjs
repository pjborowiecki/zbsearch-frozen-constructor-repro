import { inspect } from "node:util";
import { create, freeze, insertMultiple, search } from "zbsearch";

const docs = [
  { id: "a", text: "call the class constructor" },
  { id: "b", text: "connect to the server" },
];

for (const frozen of [false, true]) {
  const db = create({ schema: { text: "string" } });
  insertMultiple(db, docs);
  if (frozen) freeze(db);

  for (const term of ["constructor", "con"]) {
    const { count, hits } = search(db, { term });
    const ids = hits.map((hit) => hit.id);
    console.log(`${frozen ? "frozen " : "mutable"} ${term.padEnd(11)} count ${count}, ids ${inspect(ids)}`);
  }
}
