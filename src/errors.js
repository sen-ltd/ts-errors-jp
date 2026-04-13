// TypeScript error code reference data.
// Each entry has: code, category, title (en/ja), description (en/ja),
// causes (en/ja), example code, fix example, related compiler flags.

export const CATEGORIES = [
  { id: 'all',     label: { ja: 'すべて',           en: 'All' } },
  { id: 'type',    label: { ja: '型エラー',          en: 'Type Errors' } },
  { id: 'missing', label: { ja: '未定義・未解決',     en: 'Missing / Unresolved' } },
  { id: 'strict',  label: { ja: 'Strict モード',     en: 'Strict Mode' } },
  { id: 'module',  label: { ja: 'モジュール',         en: 'Module' } },
  { id: 'misc',    label: { ja: 'その他',             en: 'Misc' } },
];

export const ERRORS = [
  // ── Type Errors ──────────────────────────────────────────────────────────
  {
    code: 'TS2322',
    category: 'type',
    title: {
      en: "Type 'X' is not assignable to type 'Y'",
      ja: "型 'X' を型 'Y' に代入することはできません",
    },
    description: {
      en: 'A value of one type is being assigned to a variable of an incompatible type. The most common TypeScript error.',
      ja: 'ある型の値を互換性のない型の変数に代入しようとしています。TypeScript で最も頻繁に見るエラーの一つ。',
    },
    causes: {
      en: ['Variable type and value type mismatch', 'Excess properties on object literal', 'Assigning null/undefined to non-nullable type'],
      ja: ['変数の型と代入する値の型が一致しない', 'オブジェクトリテラルに余分なプロパティがある', 'null / undefined を非 null 型に代入しようとしている'],
    },
    example: `let count: number = 'hello'; // TS2322\nlet flag: boolean = 1;       // TS2322`,
    fix: `let count: number = 42;\nlet flag: boolean = true;`,
    relatedFlags: ['--strict', '--strictNullChecks'],
  },
  {
    code: 'TS2345',
    category: 'type',
    title: {
      en: "Argument of type 'X' is not assignable to parameter of type 'Y'",
      ja: "型 'X' の引数を型 'Y' のパラメーターに割り当てることはできません",
    },
    description: {
      en: 'A function argument has the wrong type.',
      ja: '関数に渡した引数の型が、パラメーターの型と一致しません。',
    },
    causes: {
      en: ['Passing a string where a number is expected', 'Optional field used where required field is needed', 'Union type not narrowed before passing'],
      ja: ['number 型を期待しているところに string を渡している', 'optional フィールドを含むオブジェクトを required なパラメーターに渡している', 'Union 型を絞り込まずに渡している'],
    },
    example: `function double(n: number) { return n * 2; }\ndouble('3'); // TS2345`,
    fix: `double(3);\ndouble(Number('3'));`,
    relatedFlags: ['--strict'],
  },
  {
    code: 'TS2339',
    category: 'type',
    title: {
      en: "Property 'x' does not exist on type 'Y'",
      ja: "プロパティ 'x' は型 'Y' に存在しません",
    },
    description: {
      en: 'Accessing a property that is not declared on the type.',
      ja: '型に存在しないプロパティにアクセスしようとしています。',
    },
    causes: {
      en: ['Typo in property name', 'Property added dynamically but not in type definition', 'Using a base type instead of a derived type'],
      ja: ['プロパティ名のタイポ', '動的に追加したプロパティが型定義にない', '派生型ではなく基底型を使っている'],
    },
    example: `const user = { name: 'Alice' };\nconsole.log(user.age); // TS2339`,
    fix: `interface User { name: string; age?: number; }\nconst user: User = { name: 'Alice' };\nconsole.log(user.age);`,
    relatedFlags: [],
  },
  {
    code: 'TS2540',
    category: 'type',
    title: {
      en: "Cannot assign to 'x' because it is a read-only property",
      ja: "'x' は読み取り専用プロパティであるため、代入することはできません",
    },
    description: {
      en: 'Attempting to write to a property declared with readonly.',
      ja: 'readonly で宣言されたプロパティに書き込もうとしています。',
    },
    causes: {
      en: ['Writing to a readonly property', 'Modifying a const enum member', 'Mutating a frozen object inferred as readonly'],
      ja: ['readonly プロパティへの書き込み', 'const enum のメンバーを変更しようとしている', 'readonly と推論された frozen オブジェクトの変更'],
    },
    example: `interface Point { readonly x: number; y: number; }\nconst p: Point = { x: 0, y: 0 };\np.x = 1; // TS2540`,
    fix: `// Create a new object instead of mutating\nconst p2: Point = { ...p, x: 1 };`,
    relatedFlags: ['--strict'],
  },
  {
    code: 'TS2554',
    category: 'type',
    title: {
      en: "Expected N arguments, but got M",
      ja: "N 個の引数が必要ですが、M 個指定されました",
    },
    description: {
      en: 'A function is called with the wrong number of arguments.',
      ja: '関数の呼び出し時に渡した引数の数が宣言と一致しません。',
    },
    causes: {
      en: ['Too few or too many arguments', 'Forgot to make a parameter optional', 'Calling the wrong overload'],
      ja: ['引数が多すぎる or 少なすぎる', 'パラメーターを optional にし忘れた', '誤ったオーバーロードを呼び出している'],
    },
    example: `function greet(name: string, greeting: string) {\n  return \`\${greeting}, \${name}!\`;\n}\ngreet('Alice'); // TS2554 — expected 2 arguments`,
    fix: `greet('Alice', 'Hello');\n// or make greeting optional:\nfunction greet(name: string, greeting = 'Hi') { ... }`,
    relatedFlags: [],
  },
  {
    code: 'TS2571',
    category: 'type',
    title: {
      en: "Object is of type 'unknown'",
      ja: "オブジェクトは型 'unknown' です",
    },
    description: {
      en: "Cannot use a value typed as unknown without first narrowing its type.",
      ja: "'unknown' 型の値は、型を絞り込まないと使用できません。",
    },
    causes: {
      en: ['Catching errors as unknown (TypeScript 4+ default)', 'External data with unknown shape', 'Explicitly typed as unknown'],
      ja: ['catch ブロックで error が unknown になっている（TS4+ デフォルト）', '外部データを unknown として受け取っている', '明示的に unknown 型を付与している'],
    },
    example: `try {\n  JSON.parse(data);\n} catch (e: unknown) {\n  console.log(e.message); // TS2571\n}`,
    fix: `catch (e: unknown) {\n  if (e instanceof Error) console.log(e.message);\n}`,
    relatedFlags: ['--useUnknownInCatchVariables'],
  },
  {
    code: 'TS2739',
    category: 'type',
    title: {
      en: "Type 'X' is missing the following properties from type 'Y': ...",
      ja: "型 'X' には型 'Y' からの次のプロパティがありません: ...",
    },
    description: {
      en: 'An object literal is missing required properties.',
      ja: 'オブジェクトリテラルに必須プロパティが不足しています。',
    },
    causes: {
      en: ['Forgot to initialize required fields', 'Partial assignment to a non-partial type'],
      ja: ['必須フィールドの初期化忘れ', '非 Partial 型への部分的な代入'],
    },
    example: `interface User { id: number; name: string; email: string; }\nconst u: User = { id: 1 }; // TS2739`,
    fix: `const u: User = { id: 1, name: 'Alice', email: 'a@example.com' };`,
    relatedFlags: [],
  },
  {
    code: 'TS2741',
    category: 'type',
    title: {
      en: "Property 'x' is missing in type 'A' but required in type 'B'",
      ja: "プロパティ 'x' は型 'A' にありませんが、型 'B' では必須です",
    },
    description: {
      en: 'A specific required property is absent when assigning between types.',
      ja: '型の代入時に特定の必須プロパティが欠けています。',
    },
    causes: {
      en: ['Missing one required field in an object literal', 'Returned object from a function lacks a required field'],
      ja: ['オブジェクトリテラルで 1 つの必須フィールドが欠けている', '関数から返すオブジェクトで必須フィールドが欠けている'],
    },
    example: `interface Config { host: string; port: number; }\nconst c: Config = { host: 'localhost' }; // TS2741 — missing port`,
    fix: `const c: Config = { host: 'localhost', port: 3000 };`,
    relatedFlags: [],
  },
  {
    code: 'TS2769',
    category: 'type',
    title: {
      en: "No overload matches this call",
      ja: "このコールに一致するオーバーロードはありません",
    },
    description: {
      en: 'None of the available function overloads match the arguments provided.',
      ja: '提供されたオーバーロードのどれも、渡した引数と一致しません。',
    },
    causes: {
      en: ['Argument type does not match any overload signature', 'Missing required argument in an overload', 'Wrong combination of argument types'],
      ja: ['引数の型がどのオーバーロードシグネチャにも一致しない', 'オーバーロードで必要な引数が不足している', '引数の型の組み合わせが誤っている'],
    },
    example: `function process(x: number): void;\nfunction process(x: string, flag: boolean): void;\nfunction process(x: any, flag?: any) { /* ... */ }\n\nprocess(true); // TS2769`,
    fix: `process(42);\nprocess('hello', true);`,
    relatedFlags: [],
  },
  {
    code: 'TS2749',
    category: 'type',
    title: {
      en: "'X' refers to a value, but is being used as a type here",
      ja: "'X' は値を参照していますが、ここでは型として使用されています",
    },
    description: {
      en: 'A variable or function is used in a type position with a colon or angle bracket.',
      ja: '変数や関数を型注釈の位置（: や <> の中）で使用しています。',
    },
    causes: {
      en: ['Using a runtime value where a type is expected', 'Forgetting typeof when using a variable as a type'],
      ja: ['ランタイムの値を型として使用している', 'typeof を忘れて変数を型として使っている'],
    },
    example: `const myObj = { x: 1 };\nlet v: myObj; // TS2749 — should be typeof myObj`,
    fix: `let v: typeof myObj;`,
    relatedFlags: [],
  },
  {
    code: 'TS2790',
    category: 'type',
    title: {
      en: "The operand of a 'delete' operator must be optional",
      ja: "'delete' 演算子のオペランドは optional でなければなりません",
    },
    description: {
      en: 'In strict mode, delete is only valid on optional properties.',
      ja: 'strict モードでは、delete は optional プロパティにのみ有効です。',
    },
    causes: {
      en: ['Deleting a required property from a typed object'],
      ja: ['型付きオブジェクトの必須プロパティを delete しようとしている'],
    },
    example: `interface Obj { a: number; b?: number; }\nconst o: Obj = { a: 1 };\ndelete o.a; // TS2790 — 'a' is required`,
    fix: `delete o.b; // OK — 'b' is optional`,
    relatedFlags: ['--strict'],
  },
  {
    code: 'TS2820',
    category: 'type',
    title: {
      en: "Did you mean the static member 'Enum.X' instead of 'Enum[Enum.X]'?",
      ja: "'Enum[Enum.X]' ではなく静的メンバー 'Enum.X' を指定しましたか?",
    },
    description: {
      en: 'Enum member used with double-indexing syntax.',
      ja: 'enum メンバーを二重インデックス記法で使用しています。',
    },
    causes: {
      en: ['Using Enum[Enum.Member] instead of Enum.Member'],
      ja: ['Enum.Member の代わりに Enum[Enum.Member] という形で書いている'],
    },
    example: `enum Color { Red, Green }\nconst c = Color[Color.Red]; // TS2820 — use Color.Red`,
    fix: `const c = Color.Red;`,
    relatedFlags: [],
  },
  {
    code: 'TS2845',
    category: 'type',
    title: {
      en: "This condition will always return 'true'/'false'",
      ja: "この条件は常に 'true'/'false' を返します",
    },
    description: {
      en: 'TypeScript can statically prove a condition is always true or always false.',
      ja: 'TypeScript が静的に条件が常に true または false だと証明できます。',
    },
    causes: {
      en: ['Comparing values of disjoint types', 'Narrowing already excluded the other branch'],
      ja: ['互いに重複しない型の値を比較している', '型の絞り込みにより既にもう一方の分岐が除外されている'],
    },
    example: `function check(x: string) {\n  if (x === 42) { /* ... */ } // TS2845 — string vs number\n}`,
    fix: `function check(x: string | number) {\n  if (x === 42) { /* ... */ }\n}`,
    relatedFlags: ['--strict'],
  },

  // ── Strict Mode ─────────────────────────────────────────────────────────
  {
    code: 'TS7006',
    category: 'strict',
    title: {
      en: "Parameter 'x' implicitly has an 'any' type",
      ja: "パラメーター 'x' の型は暗黙的に 'any' になります",
    },
    description: {
      en: 'A function parameter has no type annotation and TypeScript cannot infer it (implicit any). Enable --noImplicitAny or --strict to catch these.',
      ja: '関数パラメーターに型注釈がなく、TypeScript が型を推論できません（暗黙的な any）。--noImplicitAny または --strict で検出できます。',
    },
    causes: {
      en: ['Missing type annotation on a callback parameter (implicit any)', 'Generic callback not typed in context'],
      ja: ['コールバックのパラメーターに型注釈がない（暗黙的な any）', 'ジェネリックなコールバックがコンテキストで型付けされていない'],
    },
    example: `function map(arr: number[], fn) { // TS7006 — fn has implicit any\n  return arr.map(fn);\n}`,
    fix: `function map(arr: number[], fn: (n: number) => number) {\n  return arr.map(fn);\n}`,
    relatedFlags: ['--noImplicitAny', '--strict'],
  },
  {
    code: 'TS7034',
    category: 'strict',
    title: {
      en: "Variable 'x' implicitly has type 'any' in some locations",
      ja: "変数 'x' は一部のロケーションで型 'any' が暗黙的に指定されています",
    },
    description: {
      en: 'A variable is declared without a type, and in some control flow paths it has no inferred type.',
      ja: '型なしで宣言された変数について、一部の制御フローパスで型が推論できません。',
    },
    causes: {
      en: ['Variable declared without type annotation or initializer', 'Assigned in only some branches of if/switch'],
      ja: ['型注釈もイニシャライザーもなく変数を宣言している', 'if/switch の一部の分岐でのみ代入している'],
    },
    example: `let data; // TS7034\nif (Math.random() > 0.5) data = 'hello';`,
    fix: `let data: string | undefined;\nif (Math.random() > 0.5) data = 'hello';`,
    relatedFlags: ['--noImplicitAny', '--strict'],
  },
  {
    code: 'TS7053',
    category: 'strict',
    title: {
      en: "Element implicitly has an 'any' type because expression of type 'string' can't be used to index type 'X'",
      ja: "型 'string' の式を使用して型 'X' にインデックスを付けることはできないため、要素は暗黙的に 'any' 型になります",
    },
    description: {
      en: 'Indexing an object with a string key that may not exist on the type.',
      ja: '型に存在しない可能性がある文字列キーでオブジェクトにアクセスしています。',
    },
    causes: {
      en: ['Indexing a typed object with a dynamic string', 'Missing index signature on an interface'],
      ja: ['動的な文字列で型付きオブジェクトにアクセスしている', 'インターフェースにインデックスシグネチャがない'],
    },
    example: `const obj = { a: 1, b: 2 };\nconst key = 'a' as string;\nconsole.log(obj[key]); // TS7053`,
    fix: `// Option 1: Use type assertion\nconsole.log((obj as Record<string, number>)[key]);\n// Option 2: Add index signature\ninterface Obj { [k: string]: number; a: number; b: number; }`,
    relatedFlags: ['--noImplicitAny', '--strict'],
  },
  {
    code: 'TS2531',
    category: 'strict',
    title: {
      en: "Object is possibly 'null'",
      ja: "オブジェクトは 'null' の可能性があります",
    },
    description: {
      en: 'A value that might be null is used without a null check.',
      ja: 'null の可能性がある値を null チェックなしで使用しています。',
    },
    causes: {
      en: ['DOM queries like getElementById can return null', 'Nullable function return value used without guard'],
      ja: ['getElementById などの DOM クエリが null を返す可能性がある', 'null を返す可能性がある関数の戻り値をガードなしで使っている'],
    },
    example: `const el = document.getElementById('btn');\nel.textContent = 'Click'; // TS2531 — el may be null`,
    fix: `const el = document.getElementById('btn');\nif (el) el.textContent = 'Click';\n// or non-null assertion:\nel!.textContent = 'Click';`,
    relatedFlags: ['--strictNullChecks', '--strict'],
  },
  {
    code: 'TS2532',
    category: 'strict',
    title: {
      en: "Object is possibly 'undefined'",
      ja: "オブジェクトは 'undefined' の可能性があります",
    },
    description: {
      en: 'A value that might be undefined is used without checking.',
      ja: 'undefined の可能性がある値をチェックなしで使用しています。',
    },
    causes: {
      en: ['Optional parameter used without default', 'Optional chaining omitted', 'Array element at possibly out-of-bounds index'],
      ja: ['デフォルト値なしで optional パラメーターを使っている', 'optional チェーニングを使っていない', '範囲外の可能性がある配列インデックスアクセス'],
    },
    example: `function greet(name?: string) {\n  return name.toUpperCase(); // TS2532 — name may be undefined\n}`,
    fix: `function greet(name?: string) {\n  return (name ?? 'World').toUpperCase();\n}`,
    relatedFlags: ['--strictNullChecks', '--strict'],
  },
  {
    code: 'TS2564',
    category: 'strict',
    title: {
      en: "Property 'x' has no initializer and is not definitely assigned in the constructor",
      ja: "プロパティ 'x' に初期化子がなく、コンストラクターで明示的に割り当てられていません",
    },
    description: {
      en: 'A class property is declared but never initialized.',
      ja: 'クラスのプロパティが宣言されていますが、初期化されていません。',
    },
    causes: {
      en: ['Declaring a class property without assignment or initialization in the constructor'],
      ja: ['コンストラクターでの代入もイニシャライザーもなくクラスプロパティを宣言している'],
    },
    example: `class Service {\n  name: string; // TS2564\n}`,
    fix: `class Service {\n  name: string = '';\n  // or:\n  constructor(public name: string) {}\n  // or:\n  name!: string; // definite assignment assertion\n}`,
    relatedFlags: ['--strictPropertyInitialization', '--strict'],
  },
  {
    code: 'TS18047',
    category: 'strict',
    title: {
      en: "'x' is possibly 'null'",
      ja: "'x' は 'null' である可能性があります",
    },
    description: {
      en: 'Similar to TS2531 but surfaces in newer TypeScript versions with stricter null analysis.',
      ja: 'TS2531 に似ていますが、新しい TypeScript バージョンでより厳密な null 解析の結果として出ます。',
    },
    causes: {
      en: ['Nullable value used without null check in an expression context'],
      ja: ['式のコンテキストで null チェックなしに nullable な値を使っている'],
    },
    example: `const el: HTMLElement | null = document.querySelector('.btn');\nel.click(); // TS18047`,
    fix: `el?.click();\n// or:\nif (el !== null) el.click();`,
    relatedFlags: ['--strictNullChecks', '--strict'],
  },
  {
    code: 'TS18048',
    category: 'strict',
    title: {
      en: "'x' is possibly 'undefined'",
      ja: "'x' は 'undefined' である可能性があります",
    },
    description: {
      en: 'Newer form of TS2532 emitted under strict null checks for undefined-typed values.',
      ja: '厳密な null チェック下で undefined 型の値に対して出る TS2532 の新しい形式。',
    },
    causes: {
      en: ['Optional property or result accessed without undefined guard'],
      ja: ['undefined ガードなしで optional プロパティや結果にアクセスしている'],
    },
    example: `const arr = [1, 2, 3];\nconst first: number | undefined = arr[0];\nfirst.toFixed(); // TS18048`,
    fix: `first?.toFixed();\n// or:\nif (first !== undefined) first.toFixed();`,
    relatedFlags: ['--strictNullChecks', '--strict'],
  },

  // ── Missing / Unresolved ──────────────────────────────────────────────
  {
    code: 'TS2304',
    category: 'missing',
    title: {
      en: "Cannot find name 'x'",
      ja: "名前 'x' が見つかりません",
    },
    description: {
      en: 'TypeScript cannot find a variable, type, or function with the given name.',
      ja: 'TypeScript が指定した名前の変数・型・関数を見つけられません。',
    },
    causes: {
      en: ['Typo in identifier', 'Missing import', 'Global not included in lib options', 'Variable declared in another scope'],
      ja: ['識別子のタイポ', 'import し忘れ', 'lib オプションにグローバルが含まれていない', '別のスコープで宣言された変数'],
    },
    example: `console.log(userId); // TS2304 — userId is not declared`,
    fix: `const userId = 42;\nconsole.log(userId);`,
    relatedFlags: ['--lib'],
  },
  {
    code: 'TS2305',
    category: 'missing',
    title: {
      en: "Module 'X' has no exported member 'Y'",
      ja: "モジュール 'X' にエクスポートされたメンバー 'Y' はありません",
    },
    description: {
      en: 'Trying to import a named export that does not exist in the module.',
      ja: 'モジュールに存在しない名前付きエクスポートをインポートしようとしています。',
    },
    causes: {
      en: ['Misspelled export name', 'Export removed or renamed in a library update', 'Importing a type-only export as a value'],
      ja: ['エクスポート名のスペルミス', 'ライブラリの更新でエクスポートが削除または改名された', 'type-only エクスポートを値としてインポートしている'],
    },
    example: `import { readFlie } from 'fs'; // TS2305 — should be readFile`,
    fix: `import { readFile } from 'fs';`,
    relatedFlags: [],
  },
  {
    code: 'TS2307',
    category: 'module',
    title: {
      en: "Cannot find module 'X' or its corresponding type declarations",
      ja: "モジュール 'X' またはその型宣言が見つかりません",
    },
    description: {
      en: 'The module cannot be resolved or lacks type declarations.',
      ja: 'モジュールが解決できないか、型宣言ファイルがありません。',
    },
    causes: {
      en: ['Package not installed', 'Missing @types/... package', 'Wrong moduleResolution setting', 'Relative path typo'],
      ja: ['パッケージがインストールされていない', '@types/... パッケージが不足している', 'moduleResolution 設定が誤っている', '相対パスのタイポ'],
    },
    example: `import express from 'express'; // TS2307 if @types/express is missing`,
    fix: `// Install type declarations:\nnpm install --save-dev @types/express`,
    relatedFlags: ['--moduleResolution', '--paths'],
  },
  {
    code: 'TS7016',
    category: 'module',
    title: {
      en: "Could not find a declaration file for module 'X'",
      ja: "モジュール 'X' の宣言ファイルが見つかりませんでした",
    },
    description: {
      en: 'The module exists but has no TypeScript type definitions.',
      ja: 'モジュール自体は存在しますが、TypeScript の型定義がありません。',
    },
    causes: {
      en: ['Package has no @types/ declaration', 'Old package without bundled types', 'Custom local module without .d.ts'],
      ja: ['@types/ 宣言がないパッケージ', '型が同梱されていない古いパッケージ', '.d.ts のないカスタムローカルモジュール'],
    },
    example: `import _ from 'lodash'; // TS7016 if @types/lodash is missing`,
    fix: `// Option 1:\nnpm install --save-dev @types/lodash\n\n// Option 2 (quick stub):\n// typings/lodash.d.ts\ndeclare module 'lodash';`,
    relatedFlags: ['--noImplicitAny'],
  },

  // ── Duplicate / Redeclaration ────────────────────────────────────────
  {
    code: 'TS2300',
    category: 'misc',
    title: {
      en: "Duplicate identifier 'x'",
      ja: "識別子 'x' が重複しています",
    },
    description: {
      en: 'Two declarations in the same scope share the same identifier.',
      ja: '同じスコープ内に同じ識別子の宣言が 2 つあります。',
    },
    causes: {
      en: ['Declaring a variable with the same name twice', 'Two type aliases with the same name', 'Same identifier in merged declarations'],
      ja: ['同じ名前の変数を 2 回宣言している', '同じ名前の型エイリアスが 2 つある', 'マージされた宣言で同じ識別子が使われている'],
    },
    example: `const id = 1;\nconst id = 2; // TS2300`,
    fix: `const id1 = 1;\nconst id2 = 2;`,
    relatedFlags: [],
  },
  {
    code: 'TS2393',
    category: 'misc',
    title: {
      en: "Duplicate function implementation",
      ja: "関数の実装が重複しています",
    },
    description: {
      en: 'Two function bodies exist for the same function name.',
      ja: '同じ関数名に対して関数の本体が 2 つ存在します。',
    },
    causes: {
      en: ['Copy-paste creating duplicate function bodies', 'Overload signatures need one implementation body'],
      ja: ['コピペで関数の本体が重複した', 'オーバーロードシグネチャには実装本体が 1 つだけ必要'],
    },
    example: `function greet() { return 'Hi'; }\nfunction greet() { return 'Hello'; } // TS2393`,
    fix: `// Keep only one implementation\nfunction greet() { return 'Hello'; }`,
    relatedFlags: [],
  },
  {
    code: 'TS2451',
    category: 'misc',
    title: {
      en: "Cannot redeclare block-scoped variable 'x'",
      ja: "ブロックスコープ変数 'x' を再宣言することはできません",
    },
    description: {
      en: 'A let or const variable is declared more than once in the same block scope.',
      ja: '同じブロックスコープ内で let または const 変数を 2 回以上宣言しています。',
    },
    causes: {
      en: ['Declaring the same let/const twice', 'Two files in the same scope both declare the same name without modules'],
      ja: ['同じ let/const を 2 回宣言している', 'モジュールがない 2 つのファイルが同じ名前を宣言している'],
    },
    example: `let x = 1;\nlet x = 2; // TS2451`,
    fix: `let x = 1;\nx = 2; // re-assignment instead of re-declaration`,
    relatedFlags: [],
  },
  {
    code: 'TS2403',
    category: 'misc',
    title: {
      en: "Subsequent variable declarations must have the same type",
      ja: "後続の変数宣言は同じ型でなければなりません",
    },
    description: {
      en: 'A var variable is declared multiple times with different types.',
      ja: 'var 変数が異なる型で複数回宣言されています。',
    },
    causes: {
      en: ['Using var (not let/const) and redeclaring with a different type', 'Multiple script files with global var declarations'],
      ja: ['var（let/const ではなく）を使用して異なる型で再宣言している', '複数のスクリプトファイルでグローバルな var を宣言している'],
    },
    example: `var x = 1;       // type: number\nvar x = 'hello'; // TS2403 — must be number`,
    fix: `// Use let/const:\nlet x: number | string = 1;\nx = 'hello';`,
    relatedFlags: [],
  },
  {
    code: 'TS2588',
    category: 'misc',
    title: {
      en: "Cannot assign to 'x' because it is a constant",
      ja: "'x' は定数であるため、代入することはできません",
    },
    description: {
      en: 'Trying to reassign a variable declared with const.',
      ja: 'const で宣言した変数に再代入しようとしています。',
    },
    causes: {
      en: ['Using = instead of creating a new variable', 'Modifying a const inside a loop or callback'],
      ja: ['新しい変数を作る代わりに = で再代入しようとしている', 'ループやコールバック内で const を変更しようとしている'],
    },
    example: `const MAX = 100;\nMAX = 200; // TS2588`,
    fix: `// Use let if mutation is needed:\nlet max = 100;\nmax = 200;`,
    relatedFlags: [],
  },
  {
    code: 'TS2551',
    category: 'misc',
    title: {
      en: "Property 'x' does not exist on type 'Y'. Did you mean 'z'?",
      ja: "プロパティ 'x' は型 'Y' に存在しません。'z' を指定しましたか?",
    },
    description: {
      en: 'TypeScript found a similar property name and suggests a correction.',
      ja: 'TypeScript が似たプロパティ名を見つけ、修正を提案しています。',
    },
    causes: {
      en: ['Minor typo in a property access'],
      ja: ['プロパティアクセスのわずかなタイポ'],
    },
    example: `const arr = [1, 2, 3];\nconsole.log(arr.lenght); // TS2551 — did you mean 'length'?`,
    fix: `console.log(arr.length);`,
    relatedFlags: [],
  },
  {
    code: 'TS2740',
    category: 'type',
    title: {
      en: "Type 'X' is missing the following properties from type 'Y' (and N more)",
      ja: "型 'X' には型 'Y' からの次のプロパティがありません (さらに N 個)",
    },
    description: {
      en: 'Multiple required properties are missing when assigning between types.',
      ja: '型の代入時に複数の必須プロパティが欠けています。',
    },
    causes: {
      en: ['Returning a nearly empty object for a complex interface', 'Assigning an empty object to a required-property type'],
      ja: ['複雑なインターフェースにほぼ空のオブジェクトを返している', '必須プロパティのある型に空オブジェクトを代入している'],
    },
    example: `interface Car { make: string; model: string; year: number; }\nconst c: Car = {}; // TS2740`,
    fix: `const c: Car = { make: 'Toyota', model: 'Corolla', year: 2023 };`,
    relatedFlags: [],
  },

  // ── Module ────────────────────────────────────────────────────────────
  {
    code: 'TS5023',
    category: 'module',
    title: {
      en: "Unknown compiler option 'x'",
      ja: "コンパイラオプション 'x' は不明です",
    },
    description: {
      en: 'A tsconfig.json option is misspelled or not supported in the current TypeScript version.',
      ja: 'tsconfig.json のオプションがスペルミスか、現在の TypeScript バージョンでサポートされていません。',
    },
    causes: {
      en: ['Typo in tsconfig.json option key', 'Option from a newer TypeScript version', 'Deprecated option'],
      ja: ['tsconfig.json のオプションキーのタイポ', '新しい TypeScript バージョンのオプション', '廃止されたオプション'],
    },
    example: `// tsconfig.json\n{\n  "compilerOptions": {\n    "strikt": true // TS5023 — should be "strict"\n  }\n}`,
    fix: `{\n  "compilerOptions": {\n    "strict": true\n  }\n}`,
    relatedFlags: [],
  },

  // ── Misc / Lint-like ──────────────────────────────────────────────────
  {
    code: 'TS6133',
    category: 'misc',
    title: {
      en: "'x' is declared but its value is never read",
      ja: "'x' は宣言されていますが、その値が読み取られることはありません",
    },
    description: {
      en: 'A variable or parameter is declared but never used.',
      ja: '変数またはパラメーターが宣言されていますが、一度も使われていません。',
    },
    causes: {
      en: ['Unused variable after refactoring', 'Unused function parameter', 'Unused import'],
      ja: ['リファクタリング後に不要になった変数', '使っていない関数パラメーター', '使っていない import'],
    },
    example: `function add(a: number, b: number) {\n  const result = a + b; // TS6133 if result is never used\n  return a;\n}`,
    fix: `function add(a: number, b: number) {\n  return a + b;\n}`,
    relatedFlags: ['--noUnusedLocals', '--noUnusedParameters'],
  },
  {
    code: 'TS6196',
    category: 'misc',
    title: {
      en: "'X' is declared but never used / only referenced in its own declaration",
      ja: "'X' は宣言されていますが、自身の宣言内でのみ参照されています",
    },
    description: {
      en: 'A type alias or interface is declared but only appears in its own definition (circular self-reference with no external use).',
      ja: '型エイリアスやインターフェースが宣言されていますが、自分自身の定義内でのみ参照されています（外部で使われていない）。',
    },
    causes: {
      en: ['Recursive type that is never used elsewhere', 'Leftover type alias after refactoring'],
      ja: ['どこでも使われていない再帰型', 'リファクタリング後に残った型エイリアス'],
    },
    example: `type Node = { value: number; next: Node | null }; // TS6196 if Node is never used`,
    fix: `// Use Node somewhere:\nconst head: Node = { value: 1, next: null };`,
    relatedFlags: ['--noUnusedLocals'],
  },
];

/**
 * Find a single error by its code (case-insensitive).
 * @param {string} code - e.g. 'TS2322' or 'ts2322'
 * @returns {object|null}
 */
export function findByCode(code) {
  const normalized = String(code).toUpperCase();
  return ERRORS.find((e) => e.code === normalized) ?? null;
}

/**
 * Search errors by query string and language.
 * Matches against code, title, description, and causes.
 * @param {string} query
 * @param {'ja'|'en'} [lang='ja']
 * @returns {object[]}
 */
export function searchErrors(query, lang = 'ja') {
  const q = query.trim().toLowerCase();
  if (!q) return ERRORS;
  return ERRORS.filter((e) => {
    if (e.code.toLowerCase().includes(q)) return true;
    if (e.title.en.toLowerCase().includes(q)) return true;
    if (e.title.ja.toLowerCase().includes(q)) return true;
    if (e.description[lang].toLowerCase().includes(q)) return true;
    if (e.causes[lang].some((c) => c.toLowerCase().includes(q))) return true;
    return false;
  });
}

/**
 * Filter errors by category id.
 * 'all' returns all errors.
 * @param {string} category
 * @returns {object[]}
 */
export function filterByCategory(category) {
  if (category === 'all') return ERRORS;
  return ERRORS.filter((e) => e.category === category);
}
