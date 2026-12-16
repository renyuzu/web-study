// ==========================================
// 1. 変数（const, let）とデータ型
// ==========================================
const userName = "太郎";       // 文字列（再代入不可）
let loginCount = 1;            // 数値（再代入可）
loginCount = loginCount + 1;   // 値を上書き（2になる）
const isMember = true;         // 真偽値

console.log("--- 1. 変数とデータ型 ---");
console.log(userName, loginCount, isMember);

// ==========================================
// 2. 配列・オブジェクト操作
// ==========================================
// 配列（0番目から数える）
const skills = ["HTML", "CSS", "Git"];
skills.push("JavaScript"); // 末尾に追加

// オブジェクト（名前: 値 のペア）
const user = {
  name: "太郎",
  age: 25,
  prefecture: "大阪府"
};
user.age = 26; // プロパティの値を更新

console.log("--- 2. 配列とオブジェクト ---");
console.log("1つ目のスキル:", skills[0]);
console.log("スキル一覧:", skills);
console.log("ユーザー名:", user.name, "年齢:", user.age);

// ==========================================
// 3. 条件分岐（if / else if / else）
// ==========================================
const score = 85;

console.log("--- 3. 条件分岐 ---");
if (score >= 80) {
  console.log("合格（優秀）です！");
} else if (score >= 60) {
  console.log("合格です");
} else {
  console.log("再テストです");
}

// ==========================================
// 4. 関数（アロー関数）
// ==========================================
// 税込み価格を計算するアロー関数
const calcTaxIncluded = (price) => {
  return Math.floor(price * 1.1);
};

console.log("--- 4. アロー関数 ---");
console.log("1000円の税込価格:", calcTaxIncluded(1000));

// ==========================================
// 5. 繰り返し処理（for, forEach, map）
// ==========================================
console.log("--- 5. 繰り返し処理 ---");

// ① for文（回数を指定して繰り返す）
for (let i = 0; i < 3; i++) {
  console.log(`for文のカウント: ${i}`);
}

// ② forEach（配列を1つずつ取り出して実行）
skills.forEach((skill) => {
  console.log(`習得中: ${skill}`);
});

// ③ map（配列の全要素を加工して「新しい配列」を作る）
const prices = [100, 200, 300];
const taxIncludedPrices = prices.map((price) => {
  return Math.floor(price * 1.1);
});
console.log("元の価格配列:", prices);
console.log("税込価格の新配列(map):", taxIncludedPrices);