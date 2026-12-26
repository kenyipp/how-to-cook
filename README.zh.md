# 家常食譜

[English](README.md) | 中文

我自己的家常菜，中英文版本。

網站：https://cook.kenyip.cc

| 分類 | 菜式 | 食譜 |
|---|---|---|
| 湯 | 參雞湯 | [中文](soups/samgyetang.zh.md) / [English](soups/samgyetang.en.md) |
| 家禽 | 雞煲 | [中文](poultry/chicken-hotpot.zh.md) / [English](poultry/chicken-hotpot.en.md) |
| 家禽 | 豉油雞 | [中文](poultry/soy-sauce-chicken.zh.md) / [English](poultry/soy-sauce-chicken.en.md) |
| 牛肉 | 薯仔牛柳粒 | [中文](beef/potato-beef-cubes.zh.md) / [English](beef/potato-beef-cubes.en.md) |
| 牛肉 | 紅酒鮮茄燉牛腩煲 | [中文](beef/red-wine-beef-brisket.zh.md) / [English](beef/red-wine-beef-brisket.en.md) |
| 豬肉 | 豬肉生菜包 | [中文](pork/pork-lettuce-wraps.zh.md) / [English](pork/pork-lettuce-wraps.en.md) |
| 蛋 | 蕃茄炒蛋 | [中文](eggs/tomato-egg.zh.md) / [English](eggs/tomato-egg.en.md) |

時間和火候只供參考，請按爐具和食材大小調整。

## 新增菜式

1. 在分類資料夾加入 `<dish>.en.md` 和 `<dish>.zh.md`，格式跟現有食譜一樣。
2. 在 `lib/catalog.ts` (包括主要材料) 和兩個 README 的列表加入該菜式。
3. 如有相片，存為 `public/photos/<dish>.jpg`。這個 repo 是公開的，請先移除相片的位置資料；`npm install` 會設定 commit hook，它和 `npm test` 都會檢查。AI 圖命名為 `<dish>.ai.jpg`，網站會加上標示；有真相片後會自動取代。
4. 執行 `npm test`，檢查中英文版本的材料和步驟數目是否一致。

## 在本機執行網站

```bash
npm install
npm run dev
```

## 靈感來源

參考自 [HowToCook 程序员做饭指南](https://github.com/Anduin2017/HowToCook)。
