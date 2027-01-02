# 巧煮意

[English](README.md) | 中文

我自己的家常菜，中英文版本。

網站：https://cook.kenyip.cc

| 分類 | 菜式 | 食譜 |
|---|---|---|
| 湯 | 參雞湯 | [中文](soups/samgyetang.zh.md) / [English](soups/samgyetang.en.md) |
| 湯 | 胡椒豬肚雞湯 | [中文](soups/pepper-pork-stomach-chicken-soup.zh.md) / [English](soups/pepper-pork-stomach-chicken-soup.en.md) |
| 湯 | 猴頭菇蟲草花玉竹瘦肉湯 | [中文](soups/lions-mane-cordyceps-pork-soup.zh.md) / [English](soups/lions-mane-cordyceps-pork-soup.en.md) |
| 湯 | 石斛花旗參麥冬無花果豬骨湯 | [中文](soups/dendrobium-ginseng-pork-bone-soup.zh.md) / [English](soups/dendrobium-ginseng-pork-bone-soup.en.md) |
| 湯 | 粟米紅蘿蔔蜜棗瑤柱豬骨湯 | [中文](soups/corn-carrot-scallop-pork-soup.zh.md) / [English](soups/corn-carrot-scallop-pork-soup.en.md) |
| 雞肉 | 重慶辣雞煲 | [中文](poultry/chicken-hotpot.zh.md) / [English](poultry/chicken-hotpot.en.md) |
| 雞肉 | 豉油雞 | [中文](poultry/soy-sauce-chicken.zh.md) / [English](poultry/soy-sauce-chicken.en.md) |
| 雞肉 | 莫氏雞煲 | [中文](poultry/mok-chicken-pot.zh.md) / [English](poultry/mok-chicken-pot.en.md) |
| 雞肉 | 棉花雞 | [中文](poultry/fish-maw-steamed-chicken.zh.md) / [English](poultry/fish-maw-steamed-chicken.en.md) |
| 牛肉 | 黑椒薯仔牛柳粒 | [中文](beef/potato-beef-cubes.zh.md) / [English](beef/potato-beef-cubes.en.md) |
| 牛肉 | 紅酒鮮茄燉牛腩煲 | [中文](beef/red-wine-beef-brisket.zh.md) / [English](beef/red-wine-beef-brisket.en.md) |
| 羊肉 | 枝竹羊腩煲 | [中文](lamb/lamb-brisket-pot.zh.md) / [English](lamb/lamb-brisket-pot.en.md) |
| 豬肉 | 豬肉生菜包 | [中文](pork/pork-lettuce-wraps.zh.md) / [English](pork/pork-lettuce-wraps.en.md) |
| 海鮮 | 冬蔭粉絲蝦煲 | [中文](seafood/tom-yum-prawn-glass-noodles.zh.md) / [English](seafood/tom-yum-prawn-glass-noodles.en.md) |
| 蛋 | 蕃茄炒蛋 | [中文](eggs/tomato-egg.zh.md) / [English](eggs/tomato-egg.en.md) |
| 飲品 | 芫荽接骨木花雞尾酒 | [中文](drinks/coriander-elderflower-cocktail.zh.md) / [English](drinks/coriander-elderflower-cocktail.en.md) |
| 飲品 | Mojito 薄荷青檸雞尾酒 | [中文](drinks/mojito.zh.md) / [English](drinks/mojito.en.md) |

時間和火候只供參考，請按爐具和食材大小調整。

## 新增菜式

1. 在分類資料夾加入 `<dish>.en.md` 和 `<dish>.zh.md`，格式跟現有食譜一樣。
2. 在 `lib/catalog.ts` (包括主要材料) 和兩個 README 的列表加入該菜式。
3. 步驟中需要計時的，在該行最後加上 `<!-- timer: 20 -->`，單位是分鐘，中英文版本都要加。多於一個就加上名稱：`<!-- timer: 雞腿 30, 原隻雞 60 -->`。時間是範圍的話，用較短的。
4. 如有相片，存為 `public/photos/<dish>.jpg`。這個 repo 是公開的，請先移除相片的位置資料；`npm install` 會設定 commit hook，它和 `npm test` 都會檢查。AI 圖命名為 `<dish>.ai.jpg`，網站會加上標示；有真相片後會自動取代。
5. 執行 `npm test`，檢查中英文版本的材料、步驟數目和計時是否一致。

## 在本機執行網站

```bash
npm install
npm run dev
```

## 靈感來源

參考自 [HowToCook 程序员做饭指南](https://github.com/Anduin2017/HowToCook)。
