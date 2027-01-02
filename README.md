# How to Cook

English | [中文](README.zh.md)

My own home cooking, written up in English and Chinese.

Website: https://cook.kenyip.cc

| Category | Dish | Recipe |
|---|---|---|
| Soup | Samgyetang (Korean Ginseng Chicken Soup) | [English](soups/samgyetang.en.md) / [中文](soups/samgyetang.zh.md) |
| Soup | White Pepper Pork Stomach and Chicken Soup | [English](soups/pepper-pork-stomach-chicken-soup.en.md) / [中文](soups/pepper-pork-stomach-chicken-soup.zh.md) |
| Soup | Lion's Mane Mushroom, Cordyceps Flower and Pork Soup | [English](soups/lions-mane-cordyceps-pork-soup.en.md) / [中文](soups/lions-mane-cordyceps-pork-soup.zh.md) |
| Soup | Dendrobium, American Ginseng and Pork Bone Soup | [English](soups/dendrobium-ginseng-pork-bone-soup.en.md) / [中文](soups/dendrobium-ginseng-pork-bone-soup.zh.md) |
| Soup | Corn, Carrot, Dried Scallop and Pork Bone Soup | [English](soups/corn-carrot-scallop-pork-soup.en.md) / [中文](soups/corn-carrot-scallop-pork-soup.zh.md) |
| Chicken | Chongqing Spicy Chicken Pot | [English](poultry/chicken-hotpot.en.md) / [中文](poultry/chicken-hotpot.zh.md) |
| Chicken | Soy Sauce Chicken | [English](poultry/soy-sauce-chicken.en.md) / [中文](poultry/soy-sauce-chicken.zh.md) |
| Chicken | Mok's Herbal Chicken Pot | [English](poultry/mok-chicken-pot.en.md) / [中文](poultry/mok-chicken-pot.zh.md) |
| Chicken | Cotton Chicken (Steamed Chicken with Fish Maw) | [English](poultry/fish-maw-steamed-chicken.en.md) / [中文](poultry/fish-maw-steamed-chicken.zh.md) |
| Beef | Black Pepper Beef with Potatoes | [English](beef/potato-beef-cubes.en.md) / [中文](beef/potato-beef-cubes.zh.md) |
| Beef | Beef Brisket Stewed with Red Wine and Tomatoes | [English](beef/red-wine-beef-brisket.en.md) / [中文](beef/red-wine-beef-brisket.zh.md) |
| Lamb | Lamb Brisket Clay Pot | [English](lamb/lamb-brisket-pot.en.md) / [中文](lamb/lamb-brisket-pot.zh.md) |
| Pork | Pork Lettuce Wraps | [English](pork/pork-lettuce-wraps.en.md) / [中文](pork/pork-lettuce-wraps.zh.md) |
| Seafood | Tom Yum Prawn and Glass Noodle Pot | [English](seafood/tom-yum-prawn-glass-noodles.en.md) / [中文](seafood/tom-yum-prawn-glass-noodles.zh.md) |
| Eggs | Tomato and Egg Stir-fry | [English](eggs/tomato-egg.en.md) / [中文](eggs/tomato-egg.zh.md) |
| Drinks | Coriander and Elderflower Cocktail | [English](drinks/coriander-elderflower-cocktail.en.md) / [中文](drinks/coriander-elderflower-cocktail.zh.md) |
| Drinks | Mojito | [English](drinks/mojito.en.md) / [中文](drinks/mojito.zh.md) |

Times and heat are a guide. Adjust them to your stove and the size of your ingredients.

## Adding a dish

1. Add `<dish>.en.md` and `<dish>.zh.md` to a category folder, laid out like the existing ones.
2. Add the dish to `lib/catalog.ts`, with its main ingredients and the time it was added (newest dishes are listed first), and to the tables in both READMEs.
3. Where a step has a time worth counting, end its line with `<!-- timer: 20 -->`, in minutes, in both languages. Label them if there are several: `<!-- timer: Legs 30, Whole chicken 60 -->`. For a range, use the shorter time.
4. Optional: add a photo as `public/photos/<dish>.jpg`. Remove its location data first, because this repo is public; a commit hook, set up by `npm install`, and `npm test` both check this. An AI picture goes in as `<dish>.ai.jpg` and is labelled on the site; a real photo replaces it.
5. Run `npm test`. It checks that both languages have the same ingredients, steps and timers.

## Running the website

```bash
npm install
npm run dev
```

## Install and offline use

The site is a progressive web app: it can be added to a phone's home screen, and after one visit every recipe and photo works without a connection. The service worker is built by `app/sw.js` from the catalog, so a new dish needs nothing extra.

## Recipes for the mobile app

Each deploy also builds [`/app/v1/recipes.json`](https://cook.kenyip.cc/app/v1/recipes.json): every dish in both languages, with its timers and picture. Only add fields to it. A change that would break installed apps goes in a new `v2` beside it.

## Inspiration

Inspired by [HowToCook](https://github.com/Anduin2017/HowToCook), a programmer's guide to cooking at home.
