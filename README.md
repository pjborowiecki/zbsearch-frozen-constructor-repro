# zbsearch: a frozen index returns a hit with no document for `constructor`

Reproduction for a zbsearch issue: once an index is frozen, a search for a word that is also a property of `Object.prototype`, such as `constructor`, counts one extra result, and that hit has no id and no document.

```sh
npm install
npm run repro
```

`repro.mjs` inserts the same two documents into two databases, freezes one of them with `freeze()`, and searches both for `constructor` and for the prefix `con`.

Output with zbsearch 4.0.4 on Node 25.1.0:

```
mutable constructor count 1, ids [ 'a' ]
mutable con         count 2, ids [ 'a', 'b' ]
frozen  constructor count 2, ids [ 'a', undefined ]
frozen  con         count 3, ids [ 'b', 'a', undefined ]
```

The extra hit is `{ id: undefined, score: NaN, document: undefined }`.
