// 互動實驗室（由 site_add_lab.py 自動寫入，也可以手動改）
// unit：對應 content.js 的單元 id；file／poster：相對網站根目錄的路徑
window.LABS = [
  {
    "id": "pourover_station",
    "unit": "u01",
    "title": "手沖站：一杯咖啡的物理帳本",
    "desc": "調研磨粒徑與粉水比，按下沖煮，濃度 TDS 與萃取率 EY 由質量守恆即時算出來，落點畫在沖煮控制圖上。",
    "tips": [
      "拖曳畫面旋轉，滾輪或雙指縮放；右側兩個滑桿改研磨粒徑 D50 與粉水比，再按「重新沖一次」。",
      "左下角沖煮控制圖：看這一杯落在 SCA 金杯框（TDS 1.15–1.35%、EY 18–22%）的哪裡。",
      "下方按鈕：剖面看粉床內部、爆炸拆開零件、透視、慢動作、標註；「研磨過細」示範萃取失衡。",
      "點「怎麼算的」看背後的公式與數字。"
    ],
    "file": "labs/pourover_station.html",
    "poster": "labs/pourover_station.jpg",
    "tool": "machine"
  }
];
