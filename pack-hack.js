/* 卡包注入器 · 控制台版
 * 用法：打开游戏页面 → F12 → Console → 整段粘贴 → 回车 → 右下角出现 🎁
 * 本地注入模式（页面暴露了 window.__archive）改完立即生效；否则写存档并刷新。
 */
/* ============================================================
 * 「1000亿分之一」卡包注入器 —— 模板
 * 由 tools/hack/build-userscript.js 注入 PACK_DATA 后生成：
 *   pack-hack.user.js    （Tampermonkey / Violentmonkey）
 *   pack-hack.console.js （浏览器控制台直接粘贴）
 * ============================================================ */
(function () {
  'use strict';
  if (window.__PACK_HACK_LOADED__) return;
  window.__PACK_HACK_LOADED__ = true;

  var STORE = 'human-archive-pixel-2';
  var DATA = [{"key": "africa","name": "非洲包","shelf": "normal","famous": false,"group": [0,6,10],"lon": 20,"sky": null,"filter": null,"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "americas","name": "美洲包","shelf": "normal","famous": false,"group": [7],"lon": -75,"sky": null,"filter": null,"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "ancient","name": "远古包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "africa","filter": ["from","to"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "antiquity","name": "古代包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "asia","filter": ["from","to"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "ar","name": "阿拉伯包","shelf": "normal","famous": false,"group": null,"lon": 45,"sky": "africa","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "arRare","name": "稀有阿拉伯包","shelf": "blue","famous": false,"group": null,"lon": 45,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "asia","name": "亚洲包","shelf": "normal","famous": false,"group": [1,2,3,4,8],"lon": 95,"sky": null,"filter": null,"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "au","name": "澳大利亚包","shelf": "normal","famous": false,"group": null,"lon": 135,"sky": "oceania","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "auRare","name": "稀有澳大利亚包","shelf": "blue","famous": false,"group": null,"lon": 135,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "base","name": "基础包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": null,"filter": null,"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "beauty","name": "美人包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["test"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "br","name": "巴西包","shelf": "normal","famous": false,"group": null,"lon": -50,"sky": "americas","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "brRare","name": "稀有巴西包","shelf": "blue","famous": false,"group": null,"lon": -50,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "cn","name": "中国包","shelf": "normal","famous": false,"group": null,"lon": 105,"sky": "asia","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "cnRare","name": "稀有中国包","shelf": "blue","famous": false,"group": null,"lon": 105,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "de","name": "德国包","shelf": "normal","famous": false,"group": null,"lon": 10,"sky": "europe","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "deRare","name": "稀有德国包","shelf": "blue","famous": false,"group": null,"lon": 10,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "earlymodern","name": "近代包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "americas","filter": ["from","to"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "eg","name": "埃及包","shelf": "normal","famous": false,"group": null,"lon": 31,"sky": "africa","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "egRare","name": "稀有埃及包","shelf": "blue","famous": false,"group": null,"lon": 31,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "elder","name": "老人包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["age"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "es","name": "西班牙包","shelf": "normal","famous": false,"group": null,"lon": -4,"sky": "europe","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "esRare","name": "稀有西班牙包","shelf": "blue","famous": false,"group": null,"lon": -4,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "et","name": "埃塞俄比亚包","shelf": "normal","famous": false,"group": null,"lon": 39,"sky": "africa","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "etRare","name": "稀有埃塞俄比亚包","shelf": "blue","famous": false,"group": null,"lon": 39,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "europe","name": "欧洲包","shelf": "normal","famous": false,"group": [5],"lon": 15,"sky": null,"filter": null,"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "fr","name": "法国包","shelf": "normal","famous": false,"group": null,"lon": 2,"sky": "europe","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "frRare","name": "稀有法国包","shelf": "blue","famous": false,"group": null,"lon": 2,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "gb","name": "英国包","shelf": "normal","famous": false,"group": null,"lon": -2,"sky": "europe","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "gbRare","name": "稀有英国包","shelf": "blue","famous": false,"group": null,"lon": -2,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "genius","name": "天才包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["test"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "gold","name": "黄金包","shelf": "gold","famous": false,"group": null,"lon": null,"sky": null,"filter": null,"odds": {"N": 0,"R": 0,"SR": 0,"SSR": 100,"UR": 0},"urChance": null,"cards": [1,3,5,10]},{"key": "gr","name": "希腊包","shelf": "normal","famous": false,"group": null,"lon": 22,"sky": "europe","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "grRare","name": "稀有希腊包","shelf": "blue","famous": false,"group": null,"lon": 22,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "happy","name": "幸福包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["test"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "id","name": "印尼包","shelf": "normal","famous": false,"group": null,"lon": 113,"sky": "oceania","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "idRare","name": "稀有印尼包","shelf": "blue","famous": false,"group": null,"lon": 113,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "in","name": "印度包","shelf": "normal","famous": false,"group": null,"lon": 78,"sky": "asia","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "inRare","name": "稀有印度包","shelf": "blue","famous": false,"group": null,"lon": 78,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "ir","name": "伊朗包","shelf": "normal","famous": false,"group": null,"lon": 53,"sky": "africa","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "irRare","name": "稀有伊朗包","shelf": "blue","famous": false,"group": null,"lon": 53,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "it","name": "意大利包","shelf": "normal","famous": false,"group": null,"lon": 12,"sky": "europe","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "itRare","name": "稀有意大利包","shelf": "blue","famous": false,"group": null,"lon": 12,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "jp","name": "日本包","shelf": "normal","famous": false,"group": null,"lon": 138,"sky": "asia","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "jpRare","name": "稀有日本包","shelf": "blue","famous": false,"group": null,"lon": 138,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "ke","name": "肯尼亚包","shelf": "normal","famous": false,"group": null,"lon": 37,"sky": "africa","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "keRare","name": "稀有肯尼亚包","shelf": "blue","famous": false,"group": null,"lon": 37,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "kid","name": "儿童包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["age"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "kr","name": "韩国包","shelf": "normal","famous": false,"group": null,"lon": 127,"sky": "asia","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "krRare","name": "稀有韩国包","shelf": "blue","famous": false,"group": null,"lon": 127,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "lucky","name": "幸运包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["test"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "medieval","name": "中世纪包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "europe","filter": ["from","to"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "mega","name": "超大稀有包","shelf": "purple","famous": false,"group": null,"lon": null,"sky": "rare","filter": null,"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "men","name": "男性包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["female"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "modern","name": "现代包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "oceania","filter": ["from","to"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "mx","name": "墨西哥包","shelf": "normal","famous": false,"group": null,"lon": -102,"sky": "americas","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "mxRare","name": "稀有墨西哥包","shelf": "blue","famous": false,"group": null,"lon": -102,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "namesake","name": "同名之缘包","shelf": "purple","famous": false,"group": null,"lon": null,"sky": null,"filter": null,"odds": {"N": 66.667,"R": 27.278,"SR": 5.456,"SSR": 0.546,"UR": 0.055},"urChance": null,"cards": [1,3,5,10]},{"key": "ng","name": "尼日利亚包","shelf": "normal","famous": false,"group": null,"lon": 8,"sky": "africa","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "ngRare","name": "稀有尼日利亚包","shelf": "blue","famous": false,"group": null,"lon": 8,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "oceania","name": "大洋洲包","shelf": "normal","famous": false,"group": [9],"lon": 145,"sky": null,"filter": null,"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "past","name": "前世回忆包","shelf": "purple","famous": false,"group": null,"lon": null,"sky": null,"filter": null,"odds": {"N": 66.667,"R": 27.278,"SR": 5.456,"SSR": 0.546,"UR": 0.055},"urChance": null,"cards": [1,3,5,10]},{"key": "pe","name": "秘鲁包","shelf": "normal","famous": false,"group": null,"lon": -75,"sky": "americas","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "peRare","name": "稀有秘鲁包","shelf": "blue","famous": false,"group": null,"lon": -75,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "ph","name": "菲律宾包","shelf": "normal","famous": false,"group": null,"lon": 122,"sky": "oceania","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "phRare","name": "稀有菲律宾包","shelf": "blue","famous": false,"group": null,"lon": 122,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "pk","name": "巴基斯坦包","shelf": "normal","famous": false,"group": null,"lon": 70,"sky": "asia","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "pkRare","name": "稀有巴基斯坦包","shelf": "blue","famous": false,"group": null,"lon": 70,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "rare","name": "稀有包","shelf": "blue","famous": false,"group": null,"lon": null,"sky": null,"filter": null,"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "ru","name": "俄罗斯包","shelf": "normal","famous": false,"group": null,"lon": 60,"sky": "europe","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "ruRare","name": "稀有俄罗斯包","shelf": "blue","famous": false,"group": null,"lon": 60,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "strong","name": "强壮包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["test"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "superRare","name": "超稀有包","shelf": "purple","famous": false,"group": null,"lon": null,"sky": "rare","filter": null,"odds": {"N": 0,"R": 0,"SR": 90.09,"SSR": 9.009,"UR": 0.901},"urChance": null,"cards": [1,3,5,10]},{"key": "th","name": "泰国包","shelf": "normal","famous": false,"group": null,"lon": 101,"sky": "oceania","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "thRare","name": "稀有泰国包","shelf": "blue","famous": false,"group": null,"lon": 101,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "tr","name": "土耳其包","shelf": "normal","famous": false,"group": null,"lon": 35,"sky": "africa","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "trRare","name": "稀有土耳其包","shelf": "blue","famous": false,"group": null,"lon": 35,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "us","name": "美国包","shelf": "normal","famous": false,"group": null,"lon": -98,"sky": "americas","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "usRare","name": "稀有美国包","shelf": "blue","famous": false,"group": null,"lon": -98,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "vn","name": "越南包","shelf": "normal","famous": false,"group": null,"lon": 106,"sky": "oceania","filter": ["profiles","places","countries"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "vnRare","name": "稀有越南包","shelf": "blue","famous": false,"group": null,"lon": 106,"sky": "rare","filter": ["profiles","places","countries"],"odds": {"N": 0,"R": 81.833,"SR": 16.367,"SSR": 1.637,"UR": 0.164},"urChance": null,"cards": [1,3,5,10]},{"key": "warrior","name": "战士包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["age","test"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "women","name": "女性包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["female"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "youth","name": "青年包","shelf": "normal","famous": false,"group": null,"lon": null,"sky": "base","filter": ["age"],"odds": {"N": 62.073,"R": 31.037,"SR": 6.207,"SSR": 0.621,"UR": 0.062},"urChance": null,"cards": [1,3,5,10]},{"key": "americasFamous","name": "美洲名人包","shelf": "purple","famous": true,"group": [7],"lon": null,"sky": null,"filter": null,"odds": null,"urChance": 0.01,"cards": [1]},{"key": "asiaFamous","name": "亚洲名人包","shelf": "purple","famous": true,"group": [1,2,3,4,8],"lon": null,"sky": null,"filter": null,"odds": null,"urChance": 0.01,"cards": [1]},{"key": "europeFamous","name": "欧洲名人包","shelf": "purple","famous": true,"group": [5],"lon": null,"sky": null,"filter": null,"odds": null,"urChance": 0.01,"cards": [1]},{"key": "famous","name": "名人包","shelf": "purple","famous": true,"group": null,"lon": null,"sky": null,"filter": null,"odds": null,"urChance": 0.01,"cards": [1]},{"key": "goldFamous","name": "黄金名人包","shelf": "gold","famous": true,"group": null,"lon": null,"sky": null,"filter": null,"odds": null,"urChance": 0.05,"cards": [1]}];
  var SHELVES = ['normal', 'blue', 'purple', 'gold'];
  var SHELF_LABEL = { normal: '普通', blue: '蓝', purple: '紫', gold: '金' };
  var SHELF_COLOR = { normal: '#8b8b8b', blue: '#3b82f6', purple: '#a855f7', gold: '#eab308' };

  var state = {
    qty: 99,
    search: '',
    shelf: '',
    replace: false,
    marketKey: '',
    autoReload: true,
    picks: Object.create(null)   // key -> {on, cards, qty}
  };

  function pickOf(p) {
    var rec = state.picks[p.key];
    if (!rec) {
      rec = state.picks[p.key] = { on: false, cards: p.cards[0], qty: state.qty };
    }
    return rec;
  }

  /* ---------------- 写入 ---------------- */

  function writeLocal() {
    var hook = window.__archive;
    var s = hook.save;
    if (state.replace) for (var k in s.packs) delete s.packs[k];
    var added = 0;
    for (var key in state.picks) {
      var rec = state.picks[key];
      if (!rec.on) continue;
      s.packs[key + ':' + rec.cards] = rec.qty;
      added++;
    }
    if (!s.packs[s.currentPack]) s.currentPack = Object.keys(s.packs)[0] || 'base:1';
    if (state.marketKey) {
      s.market = {
        slot: '15m#' + Math.floor(Date.now() / 900000),
        offers: [0, 1, 2, 3, 4, 5].map(function () { return state.marketKey + ':1'; }),
        claimed: [], goldClaimLevel: 0, baseAt: 0
      };
    }
    hook.storeSave();
    hook.syncCurrentPack();
    hook.counters();
    return added;
  }

  function writeStorage() {
    var raw;
    try { raw = JSON.parse(localStorage.getItem(STORE) || '{}'); }
    catch (e) { raw = {}; }
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) raw = {};
    raw.baseLimited = true;                       // 保住 base:1 不被重置成 10
    if (state.replace || !raw.packs || typeof raw.packs !== 'object') raw.packs = {};
    var added = 0;
    for (var key in state.picks) {
      var rec = state.picks[key];
      if (!rec.on) continue;
      raw.packs[key + ':' + rec.cards] = rec.qty;
      added++;
    }
    if (!raw.packs[raw.currentPack]) raw.currentPack = Object.keys(raw.packs)[0] || 'base:1';
    if (state.marketKey) {
      raw.market = {
        slot: '15m#' + Math.floor(Date.now() / 900000),
        offers: [0, 1, 2, 3, 4, 5].map(function () { return state.marketKey + ':1'; }),
        claimed: [], goldClaimLevel: 0, baseAt: 0
      };
    }
    localStorage.setItem(STORE, JSON.stringify(raw));
    return added;
  }

  function apply() {
    var any = Object.keys(state.picks).some(function (k) { return state.picks[k].on; });
    if (!any && !state.marketKey) { status('没有选中任何卡包', true); return; }
    var live = !!window.__archive;
    var added;
    try {
      added = live ? writeLocal() : writeStorage();
    } catch (e) {
      status('写入失败：' + e.message, true);
      return;
    }
    if (live) {
      status('已写入 ' + added + ' 种卡包，立即生效');
    } else {
      status('已写入 ' + added + ' 种卡包，' + (state.autoReload ? '正在刷新…' : '请手动刷新页面'));
      if (state.autoReload) setTimeout(function () { location.reload(); }, 700);
    }
  }

  function loadExisting() {
    var packs = null;
    if (window.__archive) packs = window.__archive.save.packs;
    else {
      try { packs = (JSON.parse(localStorage.getItem(STORE) || '{}') || {}).packs; } catch (e) { packs = null; }
    }
    if (!packs) { status('没有读到存档', true); return; }
    var n = 0;
    for (var full in packs) {
      var cut = full.lastIndexOf(':');
      if (cut < 0) continue;
      var key = full.slice(0, cut), cards = Number(full.slice(cut + 1));
      var p = DATA.find(function (x) { return x.key === key; });
      if (!p) continue;
      state.picks[key] = { on: true, cards: p.cards.indexOf(cards) >= 0 ? cards : p.cards[0], qty: packs[full] };
      n++;
    }
    render();
    status('已载入 ' + n + ' 种现有卡包');
  }

  /* ---------------- UI ---------------- */

  var host = document.createElement('div');
  host.id = 'pack-hack-host';
  host.style.cssText = 'position:fixed;z-index:2147483000;right:18px;bottom:18px;font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif';
  var root = host.attachShadow({ mode: 'open' });

  root.innerHTML = [
    '<style>',
    ':host{all:initial}',
    '*{box-sizing:border-box}',
    '.fab{position:fixed;right:18px;bottom:18px;width:52px;height:52px;border-radius:50%;border:none;cursor:pointer;',
    '  background:linear-gradient(145deg,#1e293b,#0f172a);color:#fbbf24;font-size:22px;box-shadow:0 6px 20px rgba(0,0,0,.4);}',
    '.fab:hover{transform:scale(1.06)}',
    '.panel{position:fixed;right:18px;bottom:82px;width:min(440px,94vw);max-height:72vh;display:none;flex-direction:column;',
    '  background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden}',
    '.panel.open{display:flex}',
    '.hd{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#1e293b;border-bottom:1px solid #334155}',
    '.hd b{font-size:13px;letter-spacing:.3px}',
    '.hd small{color:#94a3b8;font-size:11px}',
    '.hd button{margin-left:auto;background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer;line-height:1}',
    '.toolbar{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px;border-bottom:1px solid #1e293b;align-items:center}',
    'input,select,button{font:inherit;font-size:12px;border-radius:7px;border:1px solid #334155;background:#111c33;color:#e2e8f0;padding:4px 7px}',
    'input:focus,select:focus{outline:1px solid #f59e0b}',
    '.search{flex:1 1 130px;min-width:110px}',
    '.btn{cursor:pointer;background:#1c2b45}',
    '.btn:hover{background:#27395a}',
    '.btn.primary{background:#b45309;border-color:#d97706;color:#fff;font-weight:600}',
    '.btn.primary:hover{background:#d97706}',
    '.list{overflow:auto;padding:4px 0 8px;flex:1}',
    '.grp{padding:8px 12px 3px;font-size:11px;color:#94a3b8;display:flex;align-items:center;gap:6px}',
    '.dot{width:7px;height:7px;border-radius:50%;display:inline-block}',
    '.row{display:grid;grid-template-columns:18px 1fr 54px 62px;gap:7px;align-items:center;padding:3px 12px}',
    '.row:hover{background:#15223a}',
    '.row input[type=checkbox]{accent-color:#f59e0b;margin:0}',
    '.nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.nm i{color:#64748b;font-style:normal;font-size:11px;margin-left:4px}',
    '.row select,.row input[type=number]{padding:2px 4px;font-size:11px}',
    '.row input[type=number]{width:62px;text-align:right}',
    '.ft{border-top:1px solid #334155;padding:8px 12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#131f36}',
    '.ft label{display:flex;align-items:center;gap:4px;color:#cbd5e1;font-size:11px}',
    '.status{padding:0 12px 8px;font-size:11px;color:#7dd3fc;min-height:14px}',
    '.status.err{color:#f87171}',
    '.hint{font-size:11px;color:#64748b;padding:0 12px 8px}',
    '</style>',
    '<button class="fab" title="卡包注入器">🎁</button>',
    '<div class="panel">',
    '  <div class="hd"><b>卡包注入器</b><small id="mode"></small><button class="close" title="关闭">×</button></div>',
    '  <div class="toolbar">',
    '    <input class="search" placeholder="搜索卡包名 / key">',
    '    <select class="shelf"><option value="">全部货架</option></select>',
    '    <button class="btn all">全选</button>',
    '    <button class="btn none">全不选</button>',
    '    <button class="btn max" title="当前筛选结果全部设为 999">满 999</button>',
    '    <button class="btn existing" title="读取当前存档里已有的卡包">读现有</button>',
    '  </div>',
    '  <div class="list"></div>',
    '  <div class="ft">',
    '    <label>数量 <input class="defqty" type="number" min="1" step="1" value="99" style="width:70px"></label>',
    '    <label><input class="replace" type="checkbox">清空其它包</label>',
    '    <label>市场刷 <select class="mkt"><option value="">不刷</option></select></label>',
    '    <button class="btn primary apply">写入</button>',
    '  </div>',
    '  <div class="status"></div>',
    '</div>'
  ].join('');

  var $ = function (sel) { return root.querySelector(sel); };
  var listEl = $('.list'), statusEl = $('.status');

  function status(msg, isErr) {
    statusEl.textContent = msg;
    statusEl.className = 'status' + (isErr ? ' err' : '');
  }

  // 货架筛选与市场下拉
  SHELVES.forEach(function (s) {
    var o = document.createElement('option');
    o.value = s; o.textContent = SHELF_LABEL[s] + '（' + DATA.filter(function (p) { return p.shelf === s; }).length + '）';
    $('.shelf').appendChild(o);
  });
  var mkt = $('.mkt');
  DATA.filter(function (p) { return p.famous; }).forEach(function (p) {
    var o = document.createElement('option');
    o.value = p.key; o.textContent = p.name;
    mkt.appendChild(o);
  });
  // 除名人包外的全部类型也可以刷进市场
  DATA.filter(function (p) { return !p.famous; }).forEach(function (p) {
    var o = document.createElement('option');
    o.value = p.key; o.textContent = p.name;
    mkt.appendChild(o);
  });

  function render() {
    var q = state.search.trim().toLowerCase();
    var rows = DATA.filter(function (p) {
      if (state.shelf && p.shelf !== state.shelf) return false;
      if (!q) return true;
      return p.name.toLowerCase().indexOf(q) >= 0 || p.key.toLowerCase().indexOf(q) >= 0;
    });
    listEl.textContent = '';
    // 数据是按 key 排的，货架不连续，必须按货架分组后再渲染
    SHELVES.forEach(function (sh) {
      var group = rows.filter(function (p) { return p.shelf === sh; })
        .sort(function (a, b) { return a.name.localeCompare(b.name, 'zh'); });
      if (!group.length) return;
      var g = document.createElement('div');
      g.className = 'grp';
      g.innerHTML = '<span class="dot" style="background:' + SHELF_COLOR[sh] + '"></span>' +
        SHELF_LABEL[sh] + '货架 · ' + group.length + ' 种';
      listEl.appendChild(g);
      group.forEach(function (p) {
      var rec = pickOf(p);
      var row = document.createElement('div');
      row.className = 'row';
      row.dataset.key = p.key;

      var cb = document.createElement('input');
      cb.type = 'checkbox'; cb.checked = rec.on;
      cb.addEventListener('change', function () { rec.on = cb.checked; });

      var nm = document.createElement('div');
      nm.className = 'nm';
      nm.innerHTML = p.name + '<i>' + p.key + '</i>';
      nm.title = p.name + '  [' + p.key + ']  ' +
        (p.odds ? 'N ' + p.odds.N + '% / R ' + p.odds.R + '% / SR ' + p.odds.SR + '% / SSR ' + p.odds.SSR + '% / UR ' + p.odds.UR + '%' : '名人包 · UR ' + (p.urChance * 100) + '%');

      var sel = document.createElement('select');
      p.cards.forEach(function (c) {
        var o = document.createElement('option');
        o.value = c; o.textContent = c + '张';
        if (rec.cards === c) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', function () { rec.cards = Number(sel.value); });

      var qty = document.createElement('input');
      qty.type = 'number'; qty.min = 1; qty.step = 1; qty.value = rec.qty;
      qty.addEventListener('input', function () {
        var v = Math.max(1, Math.floor(Number(qty.value) || 1));
        rec.qty = v;
      });

      row.appendChild(cb); row.appendChild(nm); row.appendChild(sel); row.appendChild(qty);
      listEl.appendChild(row);
      });
    });
    if (!rows.length) listEl.innerHTML = '<div class="hint">没有匹配的卡包</div>';
  }

  // 事件绑定
  $('.fab').addEventListener('click', function () {
    $('.panel').classList.toggle('open');
    if ($('.panel').classList.contains('open')) render();
  });
  $('.close').addEventListener('click', function () { $('.panel').classList.remove('open'); });
  $('.search').addEventListener('input', function (e) { state.search = e.target.value; render(); });
  $('.shelf').addEventListener('change', function (e) { state.shelf = e.target.value; render(); });
  $('.defqty').addEventListener('input', function (e) { state.qty = Math.max(1, Math.floor(Number(e.target.value) || 1)); });
  $('.replace').addEventListener('change', function (e) { state.replace = e.target.checked; });
  $('.mkt').addEventListener('change', function (e) { state.marketKey = e.target.value; });
  $('.apply').addEventListener('click', apply);
  $('.existing').addEventListener('click', loadExisting);

  function visibleRows() {
    var q = state.search.trim().toLowerCase();
    return DATA.filter(function (p) {
      if (state.shelf && p.shelf !== state.shelf) return false;
      if (!q) return true;
      return p.name.toLowerCase().indexOf(q) >= 0 || p.key.toLowerCase().indexOf(q) >= 0;
    });
  }
  $('.all').addEventListener('click', function () {
    visibleRows().forEach(function (p) { pickOf(p).on = true; });
    render();
  });
  $('.none').addEventListener('click', function () {
    for (var k in state.picks) state.picks[k].on = false;
    render();
  });
  $('.max').addEventListener('click', function () {
    visibleRows().forEach(function (p) { var r = pickOf(p); r.on = true; r.qty = 999; });
    render();
  });

  document.documentElement.appendChild(host);
  $('#mode').textContent = window.__archive ? '本地直改模式' : '存档改写模式';
  status(window.__archive ? '已连上游戏内部对象，改完立即生效' : '写入后需要刷新页面');
  render();
})();
