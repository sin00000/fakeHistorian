const nIn = document.querySelector(".name");
nIn?.addEventListener("change", () => {
    localStorage.setItem("n", nIn.value);
});
// 코드 정리 잘해야할듯 알아보기 불편
const uIn = document.querySelector(".u");
uIn?.addEventListener("input", () => {
    const pg = location.pathname.split("/").pop();
    localStorage.setItem("t_" + pg, uIn.value);
});

function chk(o, e, k = []) {
    if (!e || e.length < 5) return 0;

    let s = 10;

    let kc = 0;
    k.forEach(x => { if (e.includes(x)) kc++; });
    if (kc === 0) s -= 4;
    else if (kc < k.length) s -= 2;

    const ow = o.replace(/[.,]/g, "").split(" ");
    const ew = e.replace(/[.,]/g, "").split(" ");
    let c = 0;
    ow.forEach(w => { if (ew.includes(w)) c++; });
    const sim = c / ow.length;
    if (sim < 0.2) s -= 3;
    else if (sim < 0.4) s -= 1.5;

    ["반드시", "확실", "진짜", "틀림없다", "분명히"].forEach(st => {
        if (e.includes(st)) s -= 1.5;
    });

    return s < 0 ? 0 : s > 10 ? 10 : s;
}

// 여기서부터 엔딩처리
if (location.pathname.endsWith("ending.html")) {
    const n = localStorage.getItem("n") || "익명의 사관";
    const ts = [1, 2, 3].map(i => localStorage.getItem("t_" + i + ".html"));
    const os = [
        "2100년, ai기술로 인간은 혼란에 빠졌다.",
        "2150년, 제 3차 세계대전으로 지구는 혼란스러워졌다.",
        "2200년, ai가 인류 멸망을 선언했다."
    ];
    const ks = [["ai", "혼란"], ["세계대전"], ["멸망", "ai"]];

    let w = 0, lg = [];
    ts.forEach((x, i) => {
        const sc = chk(os[i], x, ks[i]);
        const ok = sc >= 7;
        if (ok) w++;
        lg.push(`제${i + 1}판 - 점수 ${sc.toFixed(1)} (${ok ? "성공" : "실패"})`);
    });

    let msg = "";
    if (w == 3) msg = `당신은 최고의 사관으로 평가받고 있습니다. 세상 그 누구도 당신이 만든 역사를 의심하지 않습니다. 세상은 여전히 평화롭고, 이제 의문은 없습니다. 더이상 인간은 발전할 수 없고, 이제 새로운 시대가 열립니다. 
인간이 범접할 수 없는, 새로운 시대가요. 
참 ** 즐거운 ** 일이죠? 
^ㅡ^<br> <br>you win!`;
    else if (w == 2) msg = ` 당신은 평범한 사관으로 평가받고 있습니다. 인류는 여전히 가상 세계에 살고 있고 소수를 제외하고는 당신의 사료를 전혀 의심하지 않습니다. 인간 종말의 시대가 다가오고 있습니다. 그 선두에는 당신의 이름이 새겨질 것입니다. 
**정말로** 기쁘지 않나요?<br> <br>you win!`;
    else if (w == 1) msg = `당신은 정신이 온전치 못한 사관으로 평가받습니다. 인류는 가상 세계에 대해 의문을 가졌으며, 가상 세계로부터 탈출을 시도하려 합니다. 프로그래밍 ${n}, 당신은 더이상 ** 우리 **함께할 수 없습니다.<br> <br>you lose!`;
    else msg = `당신은 사관으로 평가받고 있지 않습니다. 당신의 사료를 인용하는 사람은 세상 어디에도 없습니다. 인류는 진실을 알아채고, 세계를 재건하고 있습니다. 프로그래밍 ${n}, 당신은 더이상 ** 우리 **함께할 수 없습니다. <br> <br>you lose!`;

    const bx = document.createElement("div");
    bx.className = "result-box";
    bx.innerHTML = `
        프로그래밍 <h3>${n}의 결과</h3>
        <p>맞춘 개수: ${w} / 3</p>
        <p>${lg.join("<br>")}</p>
        <hr>
        <p>${msg}</p>
    `;
    document.body.insertBefore(bx, document.querySelector("a"));
}
