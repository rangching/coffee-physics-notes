// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = "https://www.youtube.com/playlist?list=PLQBQJ77XFsj4"; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "oQBK940Ka2Y", mp4: "", duration: "13:00", sections: [12, 73, 221, 345, 463, 579, 728], noVoice: "", short: "" },
  u02: { youtube: "d2vKDzOj8Jo", mp4: "", duration: "13:00", sections: [13, 90.8, 203.1, 321.2, 447.6, 568.6, 668.7], noVoice: "", short: "" },
  u03: { youtube: "Iken9zbqTwU", mp4: "", duration: "13:02", sections: [60, 150.1, 250, 370.1, 480, 600.5, 700.6], noVoice: "", short: "" },
  u04: { youtube: "rfhxL-ik4Fg", mp4: "", duration: "13:00", sections: [12, 90, 210, 302, 406, 545, 700], noVoice: "", short: "" },
  u05: { youtube: "65b8CaO_z30", mp4: "", duration: "13:00", sections: [60.1, 160.1, 260.2, 380.3, 490.4, 600.2, 700.1], noVoice: "", short: "" },
  u06: { youtube: "fy1q-IiHN4U", mp4: "", duration: "13:02", sections: [59.7, 149.8, 260.1, 370.3, 480.5, 591.1, 691.7], noVoice: "", short: "" },
  u07: { youtube: "fs88Ou6Qgao", mp4: "", duration: "13:00", sections: [70, 169.9, 269.9, 389.9, 509.9, 619.9, 700], noVoice: "", short: "" },
  u08: { youtube: "6OJxPubaLZc", mp4: "", duration: "13:01", sections: [69.9, 170.2, 280.2, 400.3, 509.8, 620.2, 710.1], noVoice: "", short: "" },
  u09: { youtube: "mnFlrynlxxo", mp4: "", duration: "13:12", sections: [64.9, 154.9, 268.9, 375.9, 493.9, 619.9, 711.9], noVoice: "", short: "" },
  u10: { youtube: "55DbviFdaOg", mp4: "", duration: "13:10", sections: [53.5, 151.9, 248.5, 383.9, 480.9, 617, 718.9], noVoice: "", short: "" },
  u11: { youtube: "4_9ZbMDam1I", mp4: "", duration: "13:11", sections: [70, 160, 270, 379, 503.9, 601.5, 693.7], noVoice: "", short: "" },
  u12: { youtube: "eAq4-rtFa5U", mp4: "", duration: "13:10", sections: [48.6, 153.6, 279.8, 400.8, 500.1, 631.4, 710.7], noVoice: "", short: "" }
};
