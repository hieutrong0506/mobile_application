"use strict";

const timer = document.getElementById("timer");
const btn_start = document.getElementById("btn_start");
const btn_stop = document.getElementById("btn_stop");
const btn_reset = document.getElementById("btn_reset");

let startTime;
let timeoutid;
let stopTime = 0;

// ========================
// 音声ファイル
// ========================
const soundStart = new Audio("./sound/start.mp3");
const soundReset = new Audio("./sound/reset.mp3");
const soundStop1 = new Audio("./sound/stop1.mp3");
const soundStop2 = new Audio("./sound/stop2.mp3");

// 音声を最初から再生する関数
function playSound(sound) {
  sound.currentTime = 0;
  sound.play();
}

// ボタンを"初期"状態とする
setButtonStateInitial();

////////////////////////
// Startボタンクリック
////////////////////////
btn_start.addEventListener(
  "click",
  function () {
    // Start音声
    playSound(soundStart);

    // 花火を消す
    document.body.classList.remove("fireworks");

    // タイマーを初期化
    stopTime = 0;

    // ボタンをタイマー"動作中"状態とする
    setButtonStateRunning();

    // スタート時間を記録
    startTime = Date.now();

    // タイマー開始
    countUp();
  },
  false
);

////////////////////////
// Stopボタンクリック
////////////////////////
btn_stop.addEventListener(
  "click",
  function () {
    // タイマーを停止
    clearTimeout(timeoutid);

    // 経過時間を保存
    stopTime = Date.now() - startTime;

    // 10秒台かどうか判定
    // 10.000秒 ～ 10.999秒
    if (stopTime >= 10000 && stopTime < 11000) {
      // 10秒台の場合
      playSound(soundStop2);

      // 花火を表示
      document.body.classList.add("fireworks");
    } else {
      // 10秒台ではない場合
      playSound(soundStop1);

      // 花火を消す
      document.body.classList.remove("fireworks");
    }

    // タイマーを"停止中"状態とする
    setButtonStateStopped();
  },
  false
);

////////////////////////
// Resetボタンクリック
////////////////////////
btn_reset.addEventListener("click", function () {
  // Reset音声
  playSound(soundReset);

  // タイマーを停止
  clearTimeout(timeoutid);

  // 花火を消す
  document.body.classList.remove("fireworks");

  // ボタンを"初期"状態とする
  setButtonStateInitial();

  // 時間をリセット
  timer.textContent = "00:00.000";

  // 経過時間をリセット
  stopTime = 0;
});

////////////////////////
// タイマー処理
////////////////////////
function countUp() {
  const d = new Date(Date.now() - startTime + stopTime);

  /* padStart()で２桁固定表示とする */
  const m = String(d.getMinutes()).padStart(2, "0");
  const s = String(d.getSeconds()).padStart(2, "0");
  const ms = String(d.getMilliseconds()).padStart(3, "0");

  /* 描画 */
  timer.textContent = `${m}:${s}.${ms}`;

  // 10msごとに再実行
  timeoutid = setTimeout(() => {
    countUp();
  }, 10);
}

////////////////////////
// 初期 または Reset後
////////////////////////
function setButtonStateInitial() {
  btn_start.classList.remove("js-inactive");
  btn_stop.classList.add("js-inactive");
  btn_reset.classList.add("js-inactive");

  btn_start.classList.remove("js-unclickable");
  btn_stop.classList.add("js-unclickable");
  btn_reset.classList.add("js-unclickable");
}

////////////////////////
// 状態:タイマー動作中
////////////////////////
function setButtonStateRunning() {
  // 時間を見えなくする
  timer.classList.add("timer-fontColor_hidden");

  // ボタンの状態
  btn_start.classList.add("js-inactive");
  btn_stop.classList.remove("js-inactive");
  btn_reset.classList.add("js-inactive");

  // クリック状態
  btn_start.classList.add("js-unclickable");
  btn_stop.classList.remove("js-unclickable");
  btn_reset.classList.add("js-unclickable");
}

////////////////////////
// 状態:タイマー停止中
////////////////////////
function setButtonStateStopped() {
  // 時間を見えるようにする
  timer.classList.remove("timer-fontColor_hidden");

  // 時間をゆっくり表示
  timer.classList.add("timer_appear");

  // ボタンの状態
  btn_start.classList.add("js-inactive");
  btn_stop.classList.add("js-inactive");
  btn_reset.classList.remove("js-inactive");

  // クリック状態
  btn_start.classList.add("js-unclickable");
  btn_stop.classList.add("js-unclickable");
  btn_reset.classList.remove("js-unclickable");
}
