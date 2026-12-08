"use strict";

// ===============================
// SOUND FUNCTIONS
// ===============================

// クリック音
function playClickSound() {
  const audio = new Audio("sound/click53.mp3");
  audio.volume = 0.35;

  audio.play().catch(function (error) {
    console.log(error);
  });
}

// 保存完了音
function playSuccessSound() {
  const audio = new Audio("sound/success.wav");
  audio.volume = 0.5;

  audio.play().catch(function (error) {
    console.log(error);
  });
}

// ===============================
// HTML ESCAPE FUNCTION
// ===============================

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, function (char) {
    const escapeMap = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return escapeMap[char];
  });
}

// ===============================
// DOM CONTENT LOADED
// ===============================

window.addEventListener(
  "DOMContentLoaded",
  function () {
    // 1. LocalStorageの確認
    if (typeof localStorage === "undefined") {
      Swal.fire({
        title: "Memo app",
        html: "このブラウザはLocal Storage機能が実装されていません。",
        type: "error",
        allowOutsideClick: false,
      });
      return;
    }

    // 2. ボタンにクリック音を追加
    const buttons = document.querySelectorAll("button, input.btn");

    buttons.forEach(function (button) {
      button.addEventListener("click", playClickSound);
    });

    // 3. チェックボックスにクリック音を追加
    document.getElementById("list").addEventListener("change", function (e) {
      if (e.target.matches("input[name='chkbox1']")) {
        playClickSound();
      }
    });

    viewStorage();
    saveLocalStorage();
    selectTable();
    delLocalStorage();
    allClearLocalStorage();
  },
  false
);

// ===============================
// 1. SAVE LOCAL STORAGE
// ===============================

function saveLocalStorage() {
  const save = document.getElementById("save");

  save.addEventListener("click", function (e) {
    e.preventDefault();

    const key = document.getElementById("textKey").value.trim();
    const value = document.getElementById("textMemo").value;

    // 入力データの確認
    if (key === "" || value.trim() === "") {
      Swal.fire({
        title: "Memo app",
        html: "Key、Memoはいずれも必須です。",
        type: "error",
        allowOutsideClick: false,
      });
      return;
    }

    // 表示用データ
    const safeKey = escapeHtml(key);
    const safeValue = escapeHtml(value);

    // 保存確認
    Swal.fire({
      title: "Memo app",
      html: "LocalStorageに " + safeKey + " " + safeValue + " を保存しますか？",
      type: "question",
      showCancelButton: true,
      allowOutsideClick: false,
    }).then(function (result) {
      if (result.value === true) {
        localStorage.setItem(key, value);

        viewStorage();

        // 保存完了音
        playSuccessSound();

        // 保存完了
        Swal.fire({
          title: "Memo app",
          html:
            "LocalStorageに " + safeKey + " " + safeValue + " を保存しました。",
          type: "success",
          allowOutsideClick: false,
        });

        document.getElementById("textKey").value = "";
        document.getElementById("textMemo").value = "";
      }
    });
  });
}

// ===============================
// 2. DELETE SELECTED DATA
// ===============================

function delLocalStorage() {
  const del = document.getElementById("del");
  const table1 = document.getElementById("table1");

  // Event Delegation
  table1.addEventListener(
    "click",
    function (e) {
      const trash = e.target.closest(".trash");

      if (trash && table1.contains(trash)) {
        e.preventDefault();

        // 親要素から行を取得
        const tr = trash.closest("tr");
        const key = tr.cells[1].textContent;
        const value = tr.cells[2].textContent;

        const safeKey = escapeHtml(key);
        const safeValue = escapeHtml(value);

        // 削除確認
        Swal.fire({
          title: "Memo app",
          html:
            "LocalStorageの " + safeKey + " " + safeValue + " を削除しますか？",
          type: "question",
          showCancelButton: true,
          allowOutsideClick: false,
        }).then(function (result) {
          if (result.value === true) {
            // LocalStorageからデータを削除
            localStorage.removeItem(key);

            // テーブルを更新
            viewStorage();

            // 保存完了音
            playSuccessSound();

            // 削除完了
            Swal.fire({
              title: "Memo app",
              html:
                "LocalStorageの " +
                safeKey +
                " " +
                safeValue +
                " を削除しました。",
              type: "success",
              allowOutsideClick: false,
            });
          }
        });
      }
    },
    false
  );

  // 選択したデータを削除
  del.addEventListener("click", function (e) {
    e.preventDefault();

    const chkbox1 = document.getElementsByName("chkbox1");
    const table1 = document.getElementById("table1");

    let w_cnt = selectCheckBox("del");

    if (w_cnt >= 1) {
      // 選択されたデータを取得
      const selectedItems = [];

      for (let i = 0; i < chkbox1.length; i++) {
        if (chkbox1[i].checked) {
          selectedItems.push({
            key: table1.rows[i + 1].cells[1].textContent,
            value: table1.rows[i + 1].cells[2].textContent,
          });
        }
      }

      // 削除確認用HTML
      const deleteList = selectedItems
        .map(function (item) {
          return (
            "<li>" +
            escapeHtml(item.key) +
            " " +
            escapeHtml(item.value) +
            "</li>"
          );
        })
        .join("");

      Swal.fire({
        title: "Memo app",
        html:
          "LocalStorageの以下のデータを削除しますか？" +
          "<ul style='text-align:left; padding-left:25px;'>" +
          deleteList +
          "</ul>",
        type: "question",
        showCancelButton: true,
        allowOutsideClick: false,
      }).then(function (result) {
        if (result.value === true) {
          // 選択したデータを削除
          selectedItems.forEach(function (item) {
            localStorage.removeItem(item.key);
          });

          viewStorage();

          // 保存完了音
          playSuccessSound();

          // 削除完了
          Swal.fire({
            title: "Memo app",
            html:
              "LocalStorageの以下のデータを削除しました。" +
              "<ul style='text-align:left; padding-left:25px;'>" +
              deleteList +
              "</ul>",
            type: "success",
            allowOutsideClick: false,
          });

          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    }
  });
}

// ===============================
// 3. DELETE ALL DATA
// ===============================

function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");

  allClear.addEventListener("click", function (e) {
    e.preventDefault();

    Swal.fire({
      title: "Memo app",
      html: "LocalStorageのデータをすべて削除します。よろしいですか？",
      type: "question",
      showCancelButton: true,
      allowOutsideClick: false,
    }).then(function (result) {
      if (result.value === true) {
        localStorage.clear();

        viewStorage();

        // 保存完了音
        playSuccessSound();

        Swal.fire({
          title: "Memo app",
          html: "すべてのデータを削除しました。",
          type: "success",
          allowOutsideClick: false,
        });

        document.getElementById("textKey").value = "";
        document.getElementById("textMemo").value = "";
      }
    });
  });
}

// ===============================
// 4. SELECT DATA
// ===============================

function selectTable() {
  const select = document.getElementById("select");

  select.addEventListener("click", function (e) {
    e.preventDefault();

    selectCheckBox("select");
  });
}

// ===============================
// 5. CHECKBOX FUNCTION
// ===============================

function selectCheckBox(mode) {
  let w_cnt = 0;

  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");

  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].textContent;
        w_textMemo = table1.rows[i + 1].cells[2].textContent;
      }

      w_cnt++;
    }
  }

  // 選択したデータを入力欄に表示
  if (w_cnt > 0) {
    document.getElementById("textKey").value = w_textKey;
    document.getElementById("textMemo").value = w_textMemo;
  }

  // Select mode
  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    }

    Swal.fire({
      title: "Memo app",
      html: "1つ選択してください。",
      type: "error",
      allowOutsideClick: false,
    });

    return 0;
  }

  // Delete mode
  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    }

    Swal.fire({
      title: "Memo app",
      html: "1つ以上選択してください。",
      type: "error",
      allowOutsideClick: false,
    });

    return 0;
  }

  return w_cnt;
}

// ===============================
// 6. VIEW LOCAL STORAGE
// ===============================

function viewStorage() {
  const list = document.getElementById("list");

  // HTMLのテーブル初期化
  while (list.rows[0]) {
    list.deleteRow(0);
  }

  // LocalStorageすべての情報の取得
  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    // LocalStorageのキーと値を表示
    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");

    // A：tdタグを定義
    list.appendChild(tr);

    // B：tdタグをtrタグに追加
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    // データを表示
    td1.innerHTML = "<input name='chkbox1' type='checkbox'>";
    td2.textContent = w_key;
    td3.textContent = localStorage.getItem(w_key);

    // C：ごみ箱アイコンを表示
    td4.innerHTML = '<img class="trash" src="img/trash_icon.png" alt="削除">';
  }

  // Tablesorter
  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });

  $("#table1").trigger("update");
}
