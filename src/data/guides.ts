export type GuideSection = {
  heading: string;
  paragraphs: string[];
  list?: { intro?: string; items: string[] };
  table?: { headers: string[]; rows: string[][] };
};

export type Guide = {
  slug: string;
  title: string;
  metaTitle?: string;
  description: string;
  excerpt: string;
  category: "construction" | "hobby";
  toolSlug: string;
  authorSlug: string;
  reviewerSlug: string;
  published: string;
  updated: string;
  readingMinutes: number;
  keyTakeaways: string[];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
};

export const guides: Guide[] = [
  {
    slug: "how-much-concrete-do-i-need",
    title: "How Much Concrete Do I Need? Volume, Bags and Waste",
    description:
      "Work out concrete volume in cubic metres or cubic yards, convert it to 25 kg, 40 kg or 80 lb bags, and add the right waste allowance before you order.",
    excerpt:
      "A practical walkthrough of concrete volume, bag yields, ready-mix thresholds and waste allowances, with a worked slab example you can copy.",
    category: "construction",
    toolSlug: "concrete-volume-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 8,
    keyTakeaways: [
      "Concrete is ordered by volume, so measure length, width and depth in the same unit first.",
      "One cubic metre equals 1.308 cubic yards; one cubic yard equals 0.765 cubic metres.",
      "Add 5% waste for a simple slab and 10% for uneven ground, footings or complex shapes.",
      "Above roughly 1.5 m³, ready-mix is usually cheaper and faster than mixing bags.",
    ],
    sections: [
      {
        heading: "Measure the pour before you do anything else",
        paragraphs: [
          "Every concrete estimate starts with three measurements: length, width and depth. Measure inside the formwork or trench, not the outside of the boards, because the boards themselves do not hold concrete. For a slab, use the longest length and the widest width. For a footing or pier, use the plan dimensions and the full depth.",
          "Keep all three measurements in the same unit. Mixing feet with inches is the single most common reason a concrete order comes out wrong. If you measure in feet and inches, convert the inches to a fraction of a foot first: 4 inches is 0.333 ft, 6 inches is 0.5 ft and 9 inches is 0.75 ft.",
          "Depth is the dimension people estimate from memory, and it is the one that changes the result fastest. Measure the depth at several points and use the average. A slab that is 100 mm in the middle but 130 mm at one edge holds noticeably more concrete than the nominal figure suggests.",
        ],
      },
      {
        heading: "The volume formula",
        paragraphs: [
          "For a rectangular slab, footing or wall, volume is length multiplied by width multiplied by depth. If you measure in metres, the answer is in cubic metres. If you measure in feet, divide the result by 27 to get cubic yards.",
          "For a round pier or column, use pi multiplied by the radius squared multiplied by the height. The radius is half the diameter, so a 300 mm pier has a 150 mm radius. Using the diameter where the radius belongs quadruples the answer.",
        ],
        table: {
          headers: ["Shape", "Formula", "Example"],
          rows: [
            ["Rectangular slab", "Length × Width × Depth", "4 m × 3 m × 0.1 m = 1.2 m³"],
            ["Round pier", "π × radius² × Height", "π × 0.15² × 1.2 m = 0.085 m³"],
            ["Wall", "Length × Height × Thickness", "6 m × 2.4 m × 0.15 m = 2.16 m³"],
          ],
        },
      },
      {
        heading: "Turn volume into bags or ready-mix",
        paragraphs: [
          "Bag yields vary by product, so always check the label on the mix you are buying. The figures below are typical starting points, not a guarantee. Divide your volume by the yield of one bag and round up, because you cannot buy part of a bag.",
          "For anything above roughly 1.5 m³, ready-mix concrete is usually cheaper and far less work than mixing dozens of bags. A small surplus is better than a shortfall: stopping halfway through a pour creates a cold joint that weakens the finished work.",
        ],
        table: {
          headers: ["Bag size", "Typical yield", "Bags per 1 m³"],
          rows: [
            ["25 kg", "0.0125 m³", "80"],
            ["40 kg", "0.02 m³", "50"],
            ["40 lb (18 kg)", "0.0085 m³", "118"],
            ["60 lb (27 kg)", "0.0127 m³", "79"],
            ["80 lb (36 kg)", "0.017 m³", "59"],
          ],
        },
      },
      {
        heading: "Choose a waste allowance",
        paragraphs: [
          "Waste covers spillage, uneven ground, over-excavation and the small losses that happen on every site. Five percent is a sensible starting point for a flat slab on firm, level formwork. Ten percent is the normal figure for footings, trenches and ground that is not perfectly level.",
          "Use 15% to 20% for complex shapes, hand-dug holes, or any pour where the depth is hard to control. The waste allowance is added to the wet volume before you divide by the bag yield, so it also increases the bag count.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "A slab 4 m long, 3 m wide and 100 mm deep has a volume of 4 × 3 × 0.1 = 1.2 m³. With 5% waste that becomes 1.26 m³. Using 25 kg bags at 0.0125 m³ each, you need 1.26 ÷ 0.0125 = 100.8 bags, so order 101 bags — or a ready-mix load.",
          "The same slab in imperial units is about 13.1 ft × 9.8 ft × 0.33 ft = 42.4 cubic feet, which is 42.4 ÷ 27 = 1.57 cubic yards. The two answers match once you allow for rounding; the unit system does not change the physics, only the arithmetic.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "Most concrete shortfalls come from one of four errors. Check your numbers against this list before you order.",
        ],
        list: {
          items: [
            "Mixing feet and inches in the same calculation without converting first.",
            "Using the diameter instead of the radius for a round pier.",
            "Forgetting that a footing or thickened edge adds volume below the slab.",
            "Ordering the exact calculated volume with no waste allowance at all.",
          ],
        },
      },
    ],
    faqs: [
      {
        q: "How much does a 25 kg bag of concrete cover?",
        a: "A 25 kg bag of general-purpose concrete mix typically yields about 0.0125 m³, which is enough for a patch roughly 1 m² at 12.5 mm thick. Always check the yield printed on the bag, because richer mixes cover less.",
      },
      {
        q: "Should I add waste to every concrete order?",
        a: "Yes. Even a well-measured slab loses some material to spillage and uneven ground. Use 5% for simple flat work and 10% or more for footings, trenches and complex shapes.",
      },
      {
        q: "How do I calculate concrete for a round column?",
        a: "Measure the diameter, halve it to get the radius, then use π × radius² × height. Keep the radius and height in the same unit. For a 300 mm diameter column that is 1.2 m tall, the volume is about 0.085 m³.",
      },
      {
        q: "Is bagged concrete as strong as ready-mix?",
        a: "A correctly mixed bagged product can reach the strength stated on its label, but consistent mixing and water quantity matter more than with ready-mix. For structural work, follow the engineer's specification and the manufacturer's instructions.",
      },
    ],
  },
  {
    slug: "how-to-calculate-tiles-for-a-room",
    title: "How to Calculate Tiles for a Room (With Waste and Boxes)",
    metaTitle: "How to Calculate Tiles for a Room",
    description:
      "Measure a floor or wall, subtract openings, allow for cuts and breakage, and convert the tile count into boxes with a clear worked example.",
    excerpt:
      "The simple area method plus the waste rules that stop you running one box short on the last row.",
    category: "construction",
    toolSlug: "tile-quantity-estimator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 7,
    keyTakeaways: [
      "Tile count is room area divided by the area of one tile.",
      "Add 10% for a straight lay and 15% or more for diagonal or patterned layouts.",
      "Round up to whole tiles, then up to whole boxes.",
      "Buy one spare box when the tile is a close match or a future repair is likely.",
    ],
    sections: [
      {
        heading: "Measure the area you are tiling",
        paragraphs: [
          "For a floor, multiply the room length by the room width. For a wall, multiply the wall length by the height you are tiling, from the floor or skirting to the ceiling or tile border. Measure in metres so the area comes out in square metres.",
          "If the room is not a simple rectangle, split it into rectangles, measure each one, and add the areas together. A bay window, alcove or chimney breast is easier to handle as two or three separate rectangles than as one complicated shape.",
        ],
      },
      {
        heading: "Subtract doors, windows and fixed objects",
        paragraphs: [
          "For wall tiling, subtract the area of doors and windows that will not be tiled. A standard door is about 0.8 m wide and 2 m high, so roughly 1.6 m². A window is length times height. Do not subtract skirting or coving if you plan to tile behind them.",
          "For floors, subtract the footprint of a bath, shower tray or kitchen island only if the tiles will not run underneath. If you are tiling wall to wall and fitting the fixtures on top, measure the full floor.",
        ],
      },
      {
        heading: "Work out tiles from tile size",
        paragraphs: [
          "Convert the tile dimensions to metres, then multiply them to get the area of one tile. A 600 mm × 600 mm tile is 0.6 × 0.6 = 0.36 m². A 300 mm × 600 mm tile is 0.18 m².",
          "Divide the total area by the area of one tile. This gives the number of whole tiles you would need if every tile could be used complete. In practice, edge tiles are cut, so the real count is higher.",
        ],
        table: {
          headers: ["Tile size", "Area per tile", "Tiles per 10 m²"],
          rows: [
            ["300 × 300 mm", "0.09 m²", "112"],
            ["300 × 600 mm", "0.18 m²", "56"],
            ["600 × 600 mm", "0.36 m²", "28"],
            ["600 × 1200 mm", "0.72 m²", "14"],
          ],
        },
      },
      {
        heading: "Add the right waste allowance",
        paragraphs: [
          "A straight lay with few cuts needs about 10% extra. A diagonal lay, herringbone pattern or a room with many corners needs 15%. Large-format tiles and tiles with a strong pattern often need 15% to 20%, because a broken tile cannot be matched from a different batch.",
          "Waste is not just breakage. It covers the cut pieces at the edges, the first and last rows, and the tiles you reject because of a chip or a bad print. Round the final number up to a whole tile before converting to boxes.",
        ],
      },
      {
        heading: "Convert tiles to boxes",
        paragraphs: [
          "Tiles are sold by the box, and the number of tiles per box varies by size and manufacturer. Divide your total tile count by the tiles per box and round up. For example, 38 tiles at 4 per box means 9.5 boxes, so buy 10.",
          "Keep one spare box if you can. Dye lots change, and a tile that is discontinued six months later is impossible to match. A spare box also covers a future repair without a visible patch.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "A bathroom floor is 4 m long and 3 m wide, so the area is 12 m². Using 600 × 600 mm tiles at 0.36 m² each, 12 ÷ 0.36 = 33.3 tiles. Add 10% waste: 33.3 × 1.1 = 36.6, which rounds up to 37 tiles.",
          "If the tiles come in boxes of four, 37 ÷ 4 = 9.25, so buy 10 boxes (40 tiles). That leaves three spare tiles, which is a sensible buffer for cuts and a future repair.",
        ],
      },
      {
        heading: "Do not forget adhesive and grout",
        paragraphs: [
          "Tile count is only part of the order. Adhesive coverage depends on the trowel notch and the substrate; a 6 mm notch typically covers 3–4 m² per 20 kg bag, while a 10 mm notch covers less. Grout depends on joint width, tile size and thickness, and a 5 kg bag often covers 4–6 m² for standard joints.",
          "Check the manufacturer's coverage figures for the exact products you buy. Buying adhesive and grout in the same trip as the tiles saves a second delivery charge.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many tiles do I need for a 12 m² room?",
        a: "It depends on tile size. With 600 × 600 mm tiles at 0.36 m² each, you need about 34 tiles before waste, or 38 tiles after 10% waste. With 300 × 300 mm tiles at 0.09 m² each, you need about 134 tiles before waste.",
      },
      {
        q: "Should I add 10% or 15% waste for tiles?",
        a: "Use 10% for a straightforward straight lay with few cuts. Use 15% for diagonal or patterned layouts, rooms with many corners, or large-format tiles that are harder to cut cleanly.",
      },
      {
        q: "How do I calculate tiles for a wall with a window?",
        a: "Measure the full wall area, then subtract the window area (width × height). Add 10% waste to the result. Do not subtract the window if you plan to tile the reveal around it.",
      },
      {
        q: "Is it cheaper to buy extra tiles or order more later?",
        a: "Buying one spare box now is almost always cheaper. A later order may come from a different dye lot, and matching a discontinued tile can be impossible.",
      },
    ],
  },
  {
    slug: "how-much-paint-do-i-need",
    title: "How Much Paint Do I Need? A Room-by-Room Method",
    description:
      "Calculate wall and ceiling area, subtract doors and windows, allow for two coats, and convert litres into cans without over-ordering.",
    excerpt:
      "Measure once, subtract openings, apply the coverage rate and buy the right number of cans for two coats.",
    category: "construction",
    toolSlug: "paint-coverage-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 7,
    keyTakeaways: [
      "Wall area is the room perimeter multiplied by the wall height.",
      "Subtract doors and windows, but not skirting you plan to paint.",
      "Most paints cover 10–12 m² per litre per coat; two coats are normal.",
      "Primer and ceiling paint are separate orders, not part of the wall figure.",
    ],
    sections: [
      {
        heading: "Measure the room, not just one wall",
        paragraphs: [
          "Add the length of all four walls to get the room perimeter. Multiply the perimeter by the ceiling height to get the gross wall area. For a 4 m × 3 m room with 2.4 m ceilings, the perimeter is 14 m and the gross wall area is 14 × 2.4 = 33.6 m².",
          "Measure the height from the floor to the ceiling, not to the top of the skirting. If you are painting the ceiling as well, measure its length and width separately and add that area to the total.",
        ],
      },
      {
        heading: "Subtract doors and windows",
        paragraphs: [
          "A standard internal door is about 0.8 m wide and 2 m high, so roughly 1.6 m². A window is its width times its height. Subtract each opening once, then add back any reveal or frame you intend to paint.",
          "Do not subtract skirting boards, coving or picture rails unless they are being replaced or left unpainted. It is better to over-estimate slightly than to run out halfway through a wall.",
        ],
      },
      {
        heading: "Apply the coverage rate",
        paragraphs: [
          "Paint tins state a coverage figure, usually 10–12 m² per litre per coat for emulsion on a smooth, sealed surface. New plaster, porous surfaces and strong colour changes absorb more, so use the lower end of the range or add 10%.",
          "Multiply the paintable area by the number of coats, then divide by the coverage rate. Two coats are standard for a colour change; a third coat may be needed when going from dark to light or when using a heavily pigmented colour.",
        ],
        table: {
          headers: ["Surface", "Typical coverage", "Notes"],
          rows: [
            ["Sealed plaster, emulsion", "11–12 m²/L", "Two coats normal"],
            ["New plaster", "8–10 m²/L", "Seal or dilute first coat"],
            ["Previously painted wood", "10–12 m²/L", "Sand and prime bare spots"],
            ["Textured or rough wall", "6–8 m²/L", "More surface area to cover"],
          ],
        },
      },
      {
        heading: "A worked example",
        paragraphs: [
          "A 4 m × 3 m room with 2.4 m ceilings has 33.6 m² of wall. Subtract a door (1.6 m²) and a window (1.5 m²) to leave 30.5 m². Two coats at 11 m² per litre gives 61 ÷ 11 = 5.5 litres.",
          "Paint is sold in 1 L, 2.5 L, 5 L and larger tins. Buying two 2.5 L tins and one 1 L tin gives 6 L, which covers the job with a small margin for touch-ups. Buying a single 5 L tin leaves you short.",
        ],
      },
      {
        heading: "Primer, undercoat and ceiling paint",
        paragraphs: [
          "Primer is a separate product with its own coverage, often 8–10 m² per litre. It is essential on bare plaster, bare wood and metal, and it can reduce the number of finish coats needed. Do not assume the finish paint will seal a porous surface on its own.",
          "Ceiling paint is usually a flat matt emulsion, and ceilings are measured separately. If you are painting walls and ceilings in the same colour, you can combine the areas, but check that the product is suitable for both surfaces.",
        ],
      },
      {
        heading: "Buying the right number of cans",
        paragraphs: [
          "Round the total litres up to the nearest available can size, then check the combination. Two smaller cans are often cheaper than one large can, and they are easier to store and carry. Keep a small amount for touch-ups after the furniture goes back.",
          "If you are painting several rooms, calculate each room separately and add the totals. Do not multiply one room by the number of rooms unless they are genuinely the same size and colour.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much paint do I need for a 4 × 3 m room?",
        a: "About 5.5–6 litres of emulsion for two coats on the walls, after subtracting a door and a window. Add separate figures for the ceiling, primer and any woodwork.",
      },
      {
        q: "Do I need two coats of paint?",
        a: "Two coats are standard for a colour change and for good durability. A third coat may be needed when covering a dark colour, painting a porous surface, or using a strongly pigmented paint.",
      },
      {
        q: "Should I subtract windows and doors from wall area?",
        a: "Yes, subtract them once if they will not be painted. Add back any reveals, frames or sills that you do plan to paint.",
      },
      {
        q: "How much area does 5 litres of paint cover?",
        a: "At 11 m² per litre per coat, 5 litres covers about 55 m² in one coat, or about 27 m² in two coats. Check the coverage printed on your tin, because it varies by product and surface.",
      },
    ],
  },
  {
    slug: "how-to-calculate-board-feet",
    title: "How to Calculate Board Feet (and What It Costs)",
    description:
      "Use the board-foot formula, understand nominal versus actual sizes, and compare lumber prices without confusing board feet and linear feet.",
    excerpt:
      "The formula every woodworker needs, plus the nominal-size trap that makes a cheap board more expensive than it looks.",
    category: "construction",
    toolSlug: "lumber-board-foot-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 6,
    keyTakeaways: [
      "Board feet = thickness (in) × width (in) × length (ft) ÷ 12.",
      "Hardwood is usually priced per board foot; softwood is often priced per linear foot.",
      "Nominal sizes are larger than actual sizes: a 1 × 6 is really about 3/4 × 5 1/2 inches.",
      "Calculate the board feet of the whole order before comparing suppliers.",
    ],
    sections: [
      {
        heading: "The board-foot formula",
        paragraphs: [
          "One board foot is a volume of 144 cubic inches: a board 1 inch thick, 12 inches wide and 12 inches long. The formula is thickness in inches multiplied by width in inches multiplied by length in feet, divided by 12.",
          "Use the nominal thickness and width for the formula, and the actual length in feet. A 1 × 6 board that is 8 feet long is 1 × 6 × 8 ÷ 12 = 4 board feet. Ten of those boards are 40 board feet.",
        ],
        table: {
          headers: ["Board (nominal)", "Length", "Board feet"],
          rows: [
            ["1 × 4", "8 ft", "2.67"],
            ["1 × 6", "8 ft", "4.00"],
            ["1 × 8", "10 ft", "6.67"],
            ["2 × 4", "8 ft", "5.33"],
            ["2 × 6", "12 ft", "12.00"],
          ],
        },
      },
      {
        heading: "Nominal versus actual size",
        paragraphs: [
          "Lumber is sold by nominal size, which is the size before planing and drying. A nominal 1 × 6 is usually about 3/4 inch thick and 5 1/2 inches wide. A nominal 2 × 4 is about 1 1/2 × 3 1/2 inches.",
          "For board-foot pricing, the trade convention is to use the nominal dimensions, because that is how the board is bought and sold. For fitting and spacing, use the actual dimensions. Mixing the two is a common source of both over-ordering and tight joints.",
        ],
      },
      {
        heading: "Board feet versus linear feet",
        paragraphs: [
          "Linear feet measure length only. They are useful for moulding, skirting and decking boards sold in fixed profiles. Board feet measure volume, and they are the standard for hardwood, thick stock and mixed-width orders.",
          "A linear foot of 1 × 4 contains half the volume of a linear foot of 1 × 8. That is why comparing a per-linear-foot price across different widths tells you almost nothing. Convert both quotes to board feet before deciding which is cheaper.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "You need eight boards of 1 × 6, each 8 feet long. Each board is 1 × 6 × 8 ÷ 12 = 4 board feet. Eight boards are 32 board feet.",
          "If the supplier charges 900 per board foot, the order costs 32 × 900 = 28,800. If another supplier quotes a per-linear-foot price, convert it to board feet first: an 8-foot 1 × 6 is 4 board feet, so a linear-foot price of 450 is equivalent to 900 per board foot.",
        ],
      },
      {
        heading: "Allow for waste and defects",
        paragraphs: [
          "Add 10% to 15% for cutting waste, knots and defects, especially on a project with many short pieces. A board with a large knot may yield less usable stock than its board-foot count suggests.",
          "If the project needs matching grain or colour, buy all the boards from one supplier in one order. Hardwood batches vary, and a later board may not match the first delivery.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a board foot?",
        a: "A board foot is 144 cubic inches of lumber: 1 inch thick, 12 inches wide and 12 inches long. It is the standard unit for pricing hardwood and thick stock.",
      },
      {
        q: "Do I use nominal or actual size for board feet?",
        a: "Use the nominal size for board-foot pricing, because that is the trade convention. Use the actual size when you are checking whether a board will fit.",
      },
      {
        q: "How many board feet are in a 2 × 4 × 8?",
        a: "A nominal 2 × 4 that is 8 feet long contains 2 × 4 × 8 ÷ 12 = 5.33 board feet.",
      },
      {
        q: "Is board feet the same as square feet?",
        a: "No. Board feet measure volume, while square feet measure area. A 1-inch-thick board has one board foot per square foot, but thicker stock has more.",
      },
    ],
  },
  {
    slug: "how-to-measure-for-a-fence",
    title: "How to Measure for a Fence: Posts, Rails and Concrete",
    description:
      "Plan a fence line, choose post spacing, count posts and rails, and estimate the concrete needed for each post hole.",
    excerpt:
      "A fence estimate is mostly counting and spacing. Get the post count right and the rest of the order follows.",
    category: "construction",
    toolSlug: "fence-post-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 7,
    keyTakeaways: [
      "Posts = the number of spaces plus one; spaces = fence length divided by spacing, rounded up.",
      "Six to eight feet is the usual post spacing for a domestic fence.",
      "Allow one to three bags of concrete per post, depending on post size and hole depth.",
      "Add a gate post at each side of every gate and brace it independently.",
    ],
    sections: [
      {
        heading: "Measure the fence line",
        paragraphs: [
          "Walk the line and measure it in metres or feet, following the actual path rather than a straight-line estimate. If the fence changes direction, measure each straight run separately and add the lengths.",
          "Note gates, corners, trees and services along the line. A gate needs a post on each side, and a corner needs a post that can take load from two directions. These are easy to miss when you divide the total length by the spacing.",
        ],
      },
      {
        heading: "Choose post spacing",
        paragraphs: [
          "Six to eight feet is the usual spacing for a domestic timber or panel fence. Eight feet is common for closeboard and panel fences; six feet gives more strength in exposed or windy sites. Check the panel or rail manufacturer's recommendation before fixing the layout.",
          "Spacing is measured between post centres, not between the inside faces. If you measure between faces, every bay will be slightly short and the panels will not fit.",
        ],
      },
      {
        heading: "Count the posts",
        paragraphs: [
          "Divide the fence length by the spacing to get the number of spaces, round up, then add one for the final post. A 100-foot fence at 8-foot spacing has 100 ÷ 8 = 12.5 spaces, which rounds up to 13, so you need 14 posts.",
          "Add extra posts for gates, corners and any change of direction. A gate is a separate opening, not a normal bay, and its posts usually need to be larger and set deeper.",
        ],
      },
      {
        heading: "Count rails and boards",
        paragraphs: [
          "Most domestic fences use two or three horizontal rails per bay. Multiply the number of bays by the number of rails, then add 10% for cuts and defects. For a panel fence, count panels rather than rails.",
          "For closeboard or feather-edge fencing, the number of boards depends on board width, overlap and fence height. A 100 mm board with a 25 mm overlap covers 75 mm of fence, so a 1.8 m high, 1.8 m wide bay needs about 24 boards.",
        ],
      },
      {
        heading: "Estimate concrete per post",
        paragraphs: [
          "A 4 × 4 inch post in a hole about 300 mm across and 600 mm deep typically needs one to two 25 kg bags of concrete. A 6 × 6 inch post in a larger hole may need two to three bags. The hole should be about three times the post width and one-third of the post length deep.",
          "Mix the concrete firm rather than wet, and slope the top away from the post so water runs off. Check the post is plumb before the concrete sets; moving it afterwards weakens the bond.",
        ],
        table: {
          headers: ["Post size", "Hole size", "Typical concrete"],
          rows: [
            ["75 × 75 mm", "225 mm × 600 mm", "1 × 25 kg bag"],
            ["100 × 100 mm", "300 mm × 600 mm", "1–2 × 25 kg bags"],
            ["150 × 150 mm", "450 mm × 750 mm", "2–3 × 25 kg bags"],
          ],
        },
      },
      {
        heading: "A worked example",
        paragraphs: [
          "A 100-foot straight run at 8-foot spacing needs 100 ÷ 8 = 12.5, rounded up to 13 spaces, plus one = 14 posts. With two rails per bay, that is 13 × 2 = 26 rails, plus 10% waste = 29 rails.",
          "At an average of 1.5 bags per post, 14 posts need 21 bags of concrete. Buy 22 to allow for a deeper hole at a corner or gate.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many posts do I need for a 100-foot fence?",
        a: "At 8-foot spacing you need 14 posts: 100 ÷ 8 = 12.5, rounded up to 13 spaces, plus one end post. Add extra posts for gates and corners.",
      },
      {
        q: "What is the best post spacing for a fence?",
        a: "Six to eight feet is typical. Use eight feet for standard panels in sheltered sites and six feet in exposed or windy locations, unless the manufacturer specifies otherwise.",
      },
      {
        q: "How many bags of concrete per fence post?",
        a: "A 4 × 4 inch post in a 300 mm × 600 mm hole usually needs one to two 25 kg bags. A larger 6 × 6 inch post may need two to three bags.",
      },
      {
        q: "Should gate posts be larger?",
        a: "Yes. Gate posts carry more load and movement than line posts, so use a larger section, set them deeper, and brace them independently where possible.",
      },
    ],
  },
  {
    slug: "how-to-calculate-yarn-yardage",
    title: "How to Calculate Yarn Yardage for a Project",
    description:
      "Use skein yardage, weight and gauge to estimate how much yarn a project needs, and substitute a different yarn without guessing.",
    excerpt:
      "Yardage is the number that matters, not skein count. Here is how to convert between weight, length and skeins.",
    category: "hobby",
    toolSlug: "yarn-yardage-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 6,
    keyTakeaways: [
      "Compare yarns by yards or metres per 100 g, not by skein weight alone.",
      "A gauge swatch tells you how much yarn one square centimetre of fabric uses.",
      "Buy at least one extra skein for swatching, joining and repair.",
      "Substituting yarn changes gauge, so re-swatch before casting on.",
    ],
    sections: [
      {
        heading: "Start with the pattern's yardage",
        paragraphs: [
          "Most patterns state the total yardage or metreage for each size, not just the number of skeins. Use that figure as your baseline. If the pattern only lists skeins, multiply the skein count by the yardage per skein printed on the label.",
          "Check the size you are making. A small difference in chest or length can change the yarn requirement by several hundred yards, especially in a long garment or a loose fit.",
        ],
      },
      {
        heading: "Convert between weight and length",
        paragraphs: [
          "Yarn labels usually give both weight and length. Divide the length by the weight to get yards or metres per gram. A 100 g skein with 200 yards is 2 yards per gram; a 50 g skein with 125 metres is 2.5 metres per gram.",
          "If you only know the weight a project used, multiply that weight by the yards per gram to estimate the yardage. This is useful when you are adapting a project that was worked in a different yarn.",
        ],
        table: {
          headers: ["Skein", "Weight", "Length", "Per gram"],
          rows: [
            ["Fingering", "100 g", "400 m", "4.0 m/g"],
            ["DK", "100 g", "250 m", "2.5 m/g"],
            ["Worsted", "100 g", "200 m", "2.0 m/g"],
            ["Chunky", "100 g", "120 m", "1.2 m/g"],
          ],
        },
      },
      {
        heading: "Use a gauge swatch",
        paragraphs: [
          "Knit or crochet a swatch at least 15 cm square in the stitch pattern, then measure it after washing or blocking. Weigh the swatch on a kitchen scale and divide by its area to get grams per square centimetre.",
          "Multiply that figure by the area of the finished piece. For a jumper with a body and two sleeves, estimate each panel separately and add them. This method is more accurate than scaling from the pattern's yarn weight alone.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "A pattern asks for 1,200 yards of DK yarn. Your chosen yarn has 250 metres per 100 g skein, which is about 273 yards. Divide 1,200 by 273 = 4.4, so buy 5 skeins.",
          "If you are substituting a yarn with 200 metres per 100 g (about 219 yards), divide 1,200 by 219 = 5.5, so buy 6 skeins. The same project needs more skeins because each one contains less length.",
        ],
      },
      {
        heading: "Buying and substituting safely",
        paragraphs: [
          "Buy all the yarn for a project in one order and check the dye lot. A later skein may be a slightly different shade, which shows up badly in a large flat panel.",
          "Add one extra skein for the swatch, joining and any repair. If you are substituting yarn, match the gauge first, then the fibre and drape. A yarn that meets the yardage but not the gauge will produce a different fabric.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I calculate how much yarn I need?",
        a: "Start with the pattern's total yardage for your size. If you only have a weight, multiply it by the yarn's yards per gram. For an original design, weigh a gauge swatch and scale by the finished area.",
      },
      {
        q: "How many skeins is 1,000 yards?",
        a: "It depends on the skein. At 200 yards per skein, 1,000 yards is 5 skeins. At 250 yards per skein, it is 4 skeins. Always divide by the yardage printed on the label.",
      },
      {
        q: "Does yarn weight equal yardage?",
        a: "No. Two 100 g skeins can contain very different lengths, because yarn density and thickness vary. Compare yards or metres per gram, not just the skein weight.",
      },
      {
        q: "How much extra yarn should I buy?",
        a: "Buy at least one extra skein, and two for a large garment or a complex pattern. The extra covers the swatch, joins, and a future repair.",
      },
    ],
  },
  {
    slug: "how-to-size-a-pc-power-supply",
    title: "How to Size a PC Power Supply Without Overpaying",
    description:
      "Estimate your system's peak power draw, add sensible headroom, and choose a PSU wattage and efficiency rating that fits the build.",
    excerpt:
      "Add up the components that actually draw power, allow for transient spikes, and ignore the wattage marketing.",
    category: "hobby",
    toolSlug: "pc-power-supply-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 6,
    keyTakeaways: [
      "Add the sustained power of the CPU, GPU and the rest of the system.",
      "Leave 20–30% headroom for transient spikes and future upgrades.",
      "Efficiency ratings affect heat and running cost, not the wattage delivered.",
      "Check connector count and length before buying a physically large PSU.",
    ],
    sections: [
      {
        heading: "Add up the components that draw power",
        paragraphs: [
          "The CPU and graphics card dominate the total. Use the manufacturer's sustained power figure, not the marketing peak. Add the motherboard, memory, drives, fans and any add-in cards. A typical office build without a discrete GPU draws well under 200 W; a gaming build with a mid-range card often draws 350–500 W.",
          "Storage and fans are small individually but add up in a large build. RGB lighting and pumps are minor compared with the CPU and GPU, but include them if you want an accurate figure.",
        ],
      },
      {
        heading: "Allow for transient spikes",
        paragraphs: [
          "Modern graphics cards can draw brief spikes well above their sustained rating. A PSU that is sized exactly to the sustained total may shut down during a spike, especially with a high-end card.",
          "Add 20% headroom for a mainstream build and 30% for a high-end or overclocked system. Headroom also covers capacitor ageing and a future GPU upgrade without replacing the PSU.",
        ],
        table: {
          headers: ["Build type", "Typical draw", "Suggested PSU"],
          rows: [
            ["Office / media", "100–180 W", "350–450 W"],
            ["Mid-range gaming", "300–450 W", "550–650 W"],
            ["High-end gaming", "500–700 W", "750–850 W"],
            ["Workstation / overclocked", "700 W+", "850–1000 W"],
          ],
        },
      },
      {
        heading: "Efficiency ratings explained",
        paragraphs: [
          "An 80 PLUS rating describes how efficiently the PSU converts mains power to DC. A Gold unit at 90% efficiency draws less from the wall and produces less heat than a Bronze unit at 85% for the same output.",
          "Efficiency does not change the wattage available to your components. A 650 W Gold and a 650 W Bronze both deliver up to 650 W; the Gold unit just wastes less electricity and runs cooler.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "A gaming build uses a 125 W CPU, a 320 W graphics card and about 100 W for the motherboard, memory, drives and fans. The sustained total is 545 W.",
          "Add 30% headroom: 545 × 1.3 = 708.5 W. A 750 W PSU covers the build with a little room for a future upgrade. A 650 W unit would run close to its limit during spikes.",
        ],
      },
      {
        heading: "Check connectors and physical fit",
        paragraphs: [
          "Wattage is only one part of the choice. Check that the PSU has the right number of PCIe power connectors for your GPU, enough SATA power for your drives, and a 12V rail that can deliver the current the card needs.",
          "Measure the case clearance before buying a long unit. Modular cables are easier to route, and a quality 550 W unit is a better choice than a cheap 750 W unit with poor protection circuitry.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a 650 W PSU enough for a modern gaming PC?",
        a: "It depends on the GPU. A mid-range card with a 125 W CPU usually fits within 650 W, but a high-end card with transient spikes may need 750 W or more. Add up the sustained figures and leave 20–30% headroom.",
      },
      {
        q: "Does a higher wattage PSU use more electricity?",
        a: "No. A PSU delivers only the power the components draw. A higher-wattage unit can run more efficiently at low load, but it does not force more electricity into the system.",
      },
      {
        q: "What does 80 PLUS Gold mean?",
        a: "It is an efficiency certification. An 80 PLUS Gold PSU converts mains power to DC more efficiently than Bronze, producing less heat and wasting less electricity at typical loads.",
      },
      {
        q: "Can I reuse an old PSU in a new build?",
        a: "Only if it has enough wattage, the right connectors, and is still within its warranty. Old units lose capacity over time, and a failed PSU can damage every component in the build.",
      },
    ],
  },
  {
    slug: "how-much-candle-wax-per-jar",
    title: "How Much Candle Wax Per Jar? A Simple Weight Method",
    description:
      "Measure a container by water weight, convert it to wax, and calculate fragrance oil so every jar is filled consistently.",
    excerpt:
      "Water weight, wax density and fragrance load — the three numbers behind a jar that sets level every time.",
    category: "hobby",
    toolSlug: "candle-wax-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 5,
    keyTakeaways: [
      "Fill the jar with water and weigh it to estimate the wax capacity.",
      "Soy wax is lighter than water: multiply the water weight by about 0.86.",
      "Fragrance oil is usually 6–10% of the wax weight, not the total weight.",
      "Leave a small headspace so the wax does not overflow as it sets.",
    ],
    sections: [
      {
        heading: "Measure the jar with water",
        paragraphs: [
          "Put the empty jar on a kitchen scale and tare it. Fill it to the level you want the finished candle to reach, then weigh the water. One millilitre of water weighs one gram, so the water weight in grams is also the volume in millilitres.",
          "Leave 1–1.5 cm of headspace below the rim. Filling to the very top looks generous in the shop but overflows when the wax expands and the wick is added.",
        ],
      },
      {
        heading: "Convert water weight to wax weight",
        paragraphs: [
          "Wax is less dense than water. Soy wax is roughly 0.86 g per millilitre, paraffin is about 0.9, and blended waxes fall between the two. Multiply the water weight by the density of your wax to get the wax weight.",
          "A jar that holds 200 g of water needs about 200 × 0.86 = 172 g of soy wax. If you use paraffin at 0.9, the same jar needs about 180 g. Check the supplier's density figure, because blends vary.",
        ],
        table: {
          headers: ["Wax type", "Approx. density", "200 g water jar"],
          rows: [
            ["Soy", "0.86 g/ml", "172 g"],
            ["Paraffin", "0.90 g/ml", "180 g"],
            ["Coconut blend", "0.88 g/ml", "176 g"],
            ["Beeswax blend", "0.95 g/ml", "190 g"],
          ],
        },
      },
      {
        heading: "Calculate fragrance oil",
        paragraphs: [
          "Fragrance load is a percentage of the wax weight, not the total weight. A 10% load in 172 g of wax is 17.2 g of fragrance oil, giving a total pour weight of 189.2 g.",
          "Most soy waxes take 6–10% fragrance, but check the manufacturer's maximum. Overloading can cause sweating, poor burn and safety problems; underloading gives a weak cold throw.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "A jar holds 200 g of water. Using soy wax at 0.86, you need 172 g of wax. At an 8% fragrance load, the oil is 172 × 0.08 = 13.8 g.",
          "Melt the wax to the temperature recommended for your wax, add the fragrance at the correct temperature, stir gently, and pour at the supplier's pour temperature. Weigh each jar rather than eyeballing the fill line.",
        ],
      },
      {
        heading: "Wick and burn testing",
        paragraphs: [
          "Wax weight does not tell you which wick to use. Wick size depends on jar diameter, wax type, fragrance load and dye. Start with the supplier's recommendation for your jar diameter, then burn-test a finished candle for at least three hours.",
          "A wick that is too small tunnels and leaves wax on the sides; one that is too large overheats the jar and can crack it. Test every new wax, fragrance and jar combination before selling or gifting.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much wax do I need for a 200 ml jar?",
        a: "A 200 ml jar holds about 200 g of water. With soy wax at 0.86 g/ml, that is about 172 g of wax, plus fragrance oil at your chosen load.",
      },
      {
        q: "Is fragrance oil a percentage of wax or total weight?",
        a: "It is a percentage of the wax weight. A 10% load in 172 g of wax is 17.2 g of fragrance oil, not 10% of the combined total.",
      },
      {
        q: "Why is my candle wax sinking in the middle?",
        a: "Soy wax commonly shrinks as it cools and can dip in the centre. Pouring at the supplier's recommended temperature and cooling slowly helps; a second pour can top up the dip.",
      },
      {
        q: "How much headspace should I leave in a jar?",
        a: "Leave about 1–1.5 cm below the rim. This gives room for the wick, prevents overflow, and keeps the flame away from the jar edge.",
      },
    ],
  },
  {
    slug: "cement-sand-aggregate-mix-ratio-guide",
    title: "Cement, Sand & Aggregate Calculation for M10, M15, M20 & M25 Concrete",
    metaTitle: "Cement, Sand & Aggregate Ratios (M10–M25)",
    description:
      "Calculate exact 50 kg cement bags, sand (m³ & cu ft) and coarse aggregate per cubic metre for M10, M15, M20 and M25 concrete using the 1.54 dry volume factor.",
    excerpt:
      "Exact quantities of cement, sand and aggregate per cubic metre for M10, M15, M20 and M25 concrete ratios, with step-by-step worked math.",
    category: "construction",
    toolSlug: "concrete-volume-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 8,
    keyTakeaways: [
      "Multiply wet concrete volume by 1.54 to get dry loose material volume before splitting by mix ratio.",
      "One 50 kg bag of Ordinary Portland Cement occupies about 0.0347 m³ (1.226 cu ft).",
      "M20 (1 : 1.5 : 3) requires roughly 8 bags of cement, 0.42 m³ sand and 0.84 m³ aggregate per m³.",
      "Excess mixing water weakens concrete sharply — keep water-cement ratio around 0.45 to 0.50 for structural slabs.",
    ],
    sections: [
      {
        heading: "Why you multiply wet volume by 1.54",
        paragraphs: [
          "When you add water to dry cement, sand and stone aggregate, the fine sand grains and cement paste slide into the empty air gaps between the coarse stones. As a result, 1 m³ of loose dry mix compacts down to less than 1 m³ of finished wet concrete.",
          "Site engineers account for that shrinkage using a standard dry volume factor of 1.54. So to produce 1 m³ of finished concrete, you actually need 1.54 m³ of combined dry ingredients before mixing.",
        ],
      },
      {
        heading: "Material quantities per 1 cubic metre of concrete",
        paragraphs: [
          "The table below uses nominal volume ratios from Indian Standard practice (IS 456) and assumes standard 50 kg cement bags (0.0347 m³ each). Always round cement up to the nearest full bag when buying.",
        ],
        table: {
          headers: ["Grade (Ratio)", "50 kg Cement Bags / m³", "Sand / m³", "Aggregate / m³", "Common Use"],
          rows: [
            ["M10 (1 : 3 : 6)", "4.4 bags (~220 kg)", "0.46 m³ (16.3 ft³)", "0.92 m³ (32.6 ft³)", "Lean bed / PCC blinding"],
            ["M15 (1 : 2 : 4)", "6.3 bags (~315 kg)", "0.44 m³ (15.5 ft³)", "0.88 m³ (31.1 ft³)", "Pathways, floor leveling"],
            ["M20 (1 : 1.5 : 3)", "8.1 bags (~405 kg)", "0.42 m³ (14.8 ft³)", "0.84 m³ (29.7 ft³)", "Slabs, beams, house footings"],
            ["M25 (1 : 1 : 2)", "11.1 bags (~555 kg)", "0.39 m³ (13.6 ft³)", "0.77 m³ (27.2 ft³)", "Heavy columns & RCC frames"],
          ],
        },
      },
      {
        heading: "Worked example: 1 m³ of M20 concrete (1 : 1.5 : 3)",
        paragraphs: [
          "First add the parts of the ratio: 1 + 1.5 + 3 = 5.5 parts. Convert 1 m³ wet concrete to dry volume: 1 × 1.54 = 1.54 m³.",
          "Cement volume = (1 ÷ 5.5) × 1.54 = 0.28 m³. Divide by 0.0347 m³ per 50 kg bag: 0.28 ÷ 0.0347 = 8.07 bags (order 8 to 9 bags depending on site wastage).",
          "Sand volume = (1.5 ÷ 5.5) × 1.54 = 0.42 m³ (about 14.8 cu ft). Coarse aggregate volume = (3 ÷ 5.5) × 1.54 = 0.84 m³ (about 29.7 cu ft).",
        ],
      },
      {
        heading: "Water and curing reminders",
        paragraphs: [
          "Use roughly 22 to 25 litres of clean water per 50 kg bag of cement for hand-mixed M20 concrete. Adding an extra bucket just to make shovelling easier reduces compressive strength significantly and causes surface dusting.",
          "Keep finished concrete continuously damp for at least 7 days (ideally 14 days in hot, dry weather like Rajasthan summer) so the cement hydrates fully.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many 50 kg cement bags are needed for 1 m³ of M20 concrete?",
        a: "Approximately 8 to 8.1 bags of 50 kg cement for nominal M20 (1 : 1.5 : 3) using the 1.54 dry volume factor.",
      },
      {
        q: "What is the volume of one 50 kg bag of cement?",
        a: "With a bulk density of 1,440 kg/m³, one 50 kg cement bag occupies 50 ÷ 1,440 = 0.0347 m³, which is about 1.226 cubic feet (34.7 litres).",
      },
      {
        q: "Which grade should I use for a residential house roof slab?",
        a: "M20 (1 : 1.5 : 3) is the standard minimum residential RCC grade for roof slabs in India, though structural drawings frequently specify M25 for longer spans or multi-storey frames.",
      },
      {
        q: "Do these figures include wastage?",
        a: "They cover geometric dry-to-wet compaction only. Add 3% to 5% extra for mixing pan residue, uneven formwork or site spillage.",
      },
    ],
  },
  {
    slug: "1000-sq-ft-slab-material-calculation",
    title: "1000 sq ft Roof Slab Material Calculation: Cement, Sand, Aggregate & Steel",
    metaTitle: "1000 sq ft Slab Material Calculation",
    description:
      "Complete material breakdown for a 1000 sq ft (92.9 m²) 5-inch RCC roof slab using M20 concrete — cement bags, sand, aggregate and steel estimate with assumptions.",
    excerpt:
      "How many cement bags, how much sand, coarse aggregate and steel rebar you need to budget for a 1000 sq ft residential roof slab.",
    category: "construction",
    toolSlug: "concrete-volume-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 7,
    keyTakeaways: [
      "A 1000 sq ft slab at 5 inches (125 mm) thick needs roughly 11.8 m³ (417 ft³) of wet concrete.",
      "With M20 mix (1 : 1.5 : 3), budget roughly 95 to 100 cement bags (50 kg), 175 ft³ sand and 350 ft³ aggregate.",
      "Preliminary residential slab steel typically runs about 80 to 100 kg per m³ (~950 to 1,180 kg total) — confirm against your structural bar bending schedule.",
      "Always verify slab thickness, bar spacing and cover blocks with a licensed structural engineer before pouring.",
    ],
    sections: [
      {
        heading: "Step 1: Wet concrete volume for a 1000 sq ft slab",
        paragraphs: [
          "Standard residential RCC roof slabs are commonly 5 inches (0.417 ft / 127 mm) thick. Multiply surface area by thickness: 1,000 sq ft × 0.417 ft = 416.7 cubic feet of wet concrete.",
          "Divide by 35.3147 to convert cubic feet to cubic metres: 416.7 ÷ 35.3147 = 11.80 m³. Note that concealed beams, sunken bathroom slabs and roof projections add extra volume beyond the flat slab.",
        ],
      },
      {
        heading: "Estimated materials summary (M20, 5-inch thickness)",
        paragraphs: [
          "Using the 1.54 dry volume factor and nominal M20 (1 : 1.5 : 3) proportions, here is the realistic ordering range for a 1000 sq ft flat slab before beams:",
        ],
        table: {
          headers: ["Material", "Theoretical Qty", "Order With ~5% Margin"],
          rows: [
            ["Wet concrete (M20)", "11.80 m³ (417 ft³)", "12.4 m³ (16.2 yd³)"],
            ["Cement (50 kg bags)", "95 bags", "100 bags"],
            ["River / M-sand", "4.95 m³ (175 ft³)", "5.2 m³ (~184 ft³)"],
            ["Coarse aggregate (20 mm)", "9.91 m³ (350 ft³)", "10.4 m³ (~367 ft³)"],
            ["TMT steel (rule of thumb)", "950–1,180 kg", "Confirm via structural drawing"],
          ],
        },
      },
      {
        heading: "What increases quantities on real houses?",
        paragraphs: [
          "Two items routinely push actual site orders 15% to 25% above a flat slab calculation: dropped beams (especially around 9-inch wide by 12–18 inch deep) and chajja / balcony cantilevers.",
          "Calculate beams separately (width × depth below slab × total length) and add that volume to your flat slab number before booking ready-mix concrete or ordering cement bags.",
        ],
      },
      {
        heading: "Pre-pour site checklist",
        paragraphs: [
          "Before starting the pour, confirm electrical conduit pipes are tied down cleanly, concrete cover blocks (20 mm for slab, 25 mm for beams) sit underneath the rebar mesh, shuttering props are braced solidly, and you have a needle vibrator ready to prevent honeycombing.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many cement bags are required for a 1000 sq ft slab?",
        a: "For a 5-inch thick flat M20 slab, roughly 95 bags theoretically (order 100 bags). If including concealed and dropped roof beams, typical totals land between 110 and 125 bags.",
      },
      {
        q: "How much steel is needed for a 1000 sq ft roof slab?",
        a: "Rough preliminary budgeting uses 80–100 kg of TMT steel per cubic metre of concrete, or around 950–1,180 kg for the flat slab alone. Always follow a structural engineer's bar bending schedule.",
      },
      {
        q: "What thickness is better: 4.5 inch or 5 inch roof slab?",
        a: "Most residential builders choose 5 inches (125 mm) for roof slabs because it allows clean space for electrical conduits while maintaining safe concrete cover and stiffer vibration control.",
      },
    ],
  },
  {
    slug: "brickwork-cement-sand-mortar-calculation",
    title: "Brickwork Calculation: Bricks, Cement & Sand per Cubic Metre & 100 sq ft",
    metaTitle: "Brickwork Cement & Sand Calculator Guide",
    description:
      "Learn how to calculate clay bricks, cement bags and sand for 1 cubic metre, 4.5-inch partition walls and 9-inch exterior walls using 1:4 and 1:6 mortar ratios.",
    excerpt:
      "Exact brick count, mortar volume, cement bags and sand required for standard 190×90×90 mm modular brickwork in 4.5-inch and 9-inch walls.",
    category: "construction",
    toolSlug: "brick-block-wall-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 7,
    keyTakeaways: [
      "One cubic metre of modular brickwork (190×90×90 mm with 10 mm mortar joint) uses exactly 500 bricks.",
      "Mortar takes up roughly 23% to 25% of wet brickwork volume — multiply by 1.33 to get dry mortar volume.",
      "Use 1 : 4 cement-sand mortar for thin 4.5-inch (115 mm) partition walls and 1 : 6 for thicker 9-inch (230 mm) walls.",
      "Order 5% extra bricks to allow for transport breakage and half-brick cuts around doors and windows.",
    ],
    sections: [
      {
        heading: "How 500 bricks per cubic metre is calculated",
        paragraphs: [
          "A standard modular Indian brick measures 190 × 90 × 90 mm. Once laid with a 10 mm mortar joint on length, width and height, its effective size becomes 200 × 100 × 100 mm (0.002 m³).",
          "Divide 1 m³ by 0.002 m³: you get exactly 500 bricks per cubic metre. With a typical 5% breakage allowance, order 525 bricks per m³. Remember that traditional non-modular local bricks vary by city (often 230 × 115 × 75 mm), so measure one brick from your supplier first.",
        ],
      },
      {
        heading: "Mortar volume, cement & sand per 1 m³ of brickwork",
        paragraphs: [
          "The bricks alone occupy 500 × (0.19 × 0.09 × 0.09) = 0.7695 m³. That leaves 0.2305 m³ of wet mortar per cubic metre of wall. Using a 1.33 dry mortar factor gives 0.307 m³ of dry cement + sand mix (often rounded to 0.31 m³ with frog filling and waste).",
        ],
        table: {
          headers: ["Wall & Mortar Ratio", "Dry Mortar / m³", "50 kg Cement Bags / m³", "Sand / m³"],
          rows: [
            ["4.5″ wall — 1 : 4 ratio", "0.31 m³", "1.78 bags (~89 kg)", "0.25 m³ (8.8 ft³)"],
            ["9″ wall — 1 : 5 ratio", "0.31 m³", "1.49 bags (~74 kg)", "0.26 m³ (9.1 ft³)"],
            ["9″ wall — 1 : 6 ratio", "0.31 m³", "1.27 bags (~64 kg)", "0.27 m³ (9.4 ft³)"],
          ],
        },
      },
      {
        heading: "Quick reference per 100 sq ft wall area",
        paragraphs: [
          "For quick site budgeting without converting every wall into cubic metres:",
        ],
        table: {
          headers: ["Wall Thickness", "Approx. Bricks / 100 sq ft", "Cement Bags / 100 sq ft", "Sand / 100 sq ft"],
          rows: [
            ["4.5 inch (half-brick)", "460–500 (incl. 5% waste)", "1.8–2.0 bags (1:4)", "9–10 cu ft"],
            ["9 inch (full-brick)", "920–1,000 (incl. 5% waste)", "2.8–3.2 bags (1:6)", "18–20 cu ft"],
          ],
        },
      },
      {
        heading: "Simple site habits that prevent wall cracks",
        paragraphs: [
          "Soak clay bricks in clean water before laying so dry clay does not pull hydration water out of fresh mortar. Always stagger vertical joints (never line two mortar joints straight above one another) and keep curing the wall with water for 7 days.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many bricks are in 1 cubic metre?",
        a: "For modular 190×90×90 mm bricks with 10 mm joints, exactly 500 bricks fit in 1 cubic metre. Order about 525 to cover breakage and cuts.",
      },
      {
        q: "How many cement bags are needed for 1000 bricks?",
        a: "Roughly 2.5 to 3 bags (50 kg) using a 1 : 6 mortar mix, or around 3.5 bags using a richer 1 : 4 mix.",
      },
      {
        q: "Should I subtract door and window openings?",
        a: "Yes. Multiply each opening's width × height × wall thickness and subtract from total gross masonry volume before ordering bricks and mortar.",
      },
    ],
  },
  {
    slug: "plastering-cement-sand-wall-putty-guide",
    title: "Plastering Cement, Sand & Wall Putty Calculation (100 sq ft & m²)",
    metaTitle: "Plaster & Wall Putty Calculation Guide",
    description:
      "Calculate cement bags and sand for 12 mm internal plaster, 15 mm rough plaster and 20 mm external plaster using 1:4 and 1:6 ratios, plus white wall putty coverage.",
    excerpt:
      "Exact cement, sand and wall putty quantities per 100 sq ft for 12 mm, 15 mm and 20 mm wall plastering.",
    category: "construction",
    toolSlug: "paint-coverage-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 6,
    keyTakeaways: [
      "Internal smooth brick face plaster is typically 12 mm thick; rough faces and external walls use 15 mm to 20 mm.",
      "Apply a 1.33 dry volume factor plus ~20% joint-filling/unevenness allowance when calculating plaster mortar.",
      "For 100 sq ft of 12 mm plaster (1 : 6), budget roughly 0.9 to 1.0 bag of cement and 4.5 to 5 cu ft of screened sand.",
      "White cement wall putty covers roughly 14 to 18 sq ft per kg for two thin coats on smooth plaster.",
    ],
    sections: [
      {
        heading: "Standard plaster thicknesses and ratios",
        paragraphs: [
          "Plaster thickness depends on the surface you are covering. Ceilings use a thinner coat (6–10 mm) with a stronger 1 : 4 mix so gravity does not pull wet mortar loose. Smooth inner brick faces take 12 mm (1 : 6), while uneven outer walls exposed to rain use 15–20 mm (1 : 4 or 1 : 5).",
        ],
        table: {
          headers: ["Surface / Plaster Type", "Thickness", "Mix Ratio", "50 kg Cement / 100 ft²", "Sand / 100 ft²"],
          rows: [
            ["Interior smooth wall", "12 mm (½″)", "1 : 6", "0.9–1.0 bag", "4.8–5.3 cu ft"],
            ["Interior rough wall", "15 mm", "1 : 5", "1.3–1.4 bags", "5.8–6.3 cu ft"],
            ["Exterior rain-facing wall", "20 mm", "1 : 4", "2.0–2.2 bags", "7.2–7.8 cu ft"],
            ["RCC ceiling plaster", "6–8 mm", "1 : 4", "0.7–0.9 bag", "2.6–3.2 cu ft"],
          ],
        },
      },
      {
        heading: "How to calculate from wall area",
        paragraphs: [
          "Take 100 sq ft (9.29 m²) of interior wall at 12 mm (0.012 m) thickness. Wet mortar volume = 9.29 × 0.012 = 0.111 m³. Add 20% to fill recessed brick joints and unevenness: 0.111 × 1.20 = 0.134 m³. Multiply by the 1.33 dry factor: 0.134 × 1.33 = 0.178 m³ dry mortar.",
          "With a 1 : 6 mix (7 total parts): cement volume = 0.178 ÷ 7 = 0.0254 m³ (× 1,440 kg/m³ = 36.6 kg ≈ 0.73 bag, rounded up to ~1 bag for real-world loss). Sand volume = 0.178 × (6 ÷ 7) = 0.153 m³ (≈ 5.4 cu ft).",
        ],
      },
      {
        heading: "Estimating wall putty before painting",
        paragraphs: [
          "After plaster cures for at least 7 to 14 days, two thin coats of white-cement wall putty create a smooth painting base and lower topcoat paint consumption. Standard coverage for two coats is 14 to 18 sq ft per kg (roughly 1.3 to 1.6 m² per kg).",
          "For a 1,000 sq ft paintable wall area, plan for roughly 55 to 70 kg of wall putty (two 30–40 kg bags), followed by one coat of interior primer and two coats of emulsion paint.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many bags of cement are needed for 100 sq ft of 12 mm plaster?",
        a: "About 0.9 to 1 bag of 50 kg cement with a 1 : 6 mix (including joint filling and site waste), or about 1.3 bags with a stronger 1 : 4 mix.",
      },
      {
        q: "How much area does a 40 kg bag of wall putty cover?",
        a: "A 40 kg bag of white-cement wall putty typically covers 550 to 700 sq ft in two thin coats on reasonably flat interior plaster.",
      },
      {
        q: "Should I sieve sand before plastering?",
        a: "Yes. Remove pebbles and coarse grains with a fine plastering mesh screen—coarse particles cause dragging grooves under the trowel and patchy weak spots.",
      },
    ],
  },
  {
    slug: "rebar-steel-weight-d2-162-formula",
    title: "Rebar Steel Weight Formula (D²/162) & Complete 8mm–25mm Weight Chart",
    metaTitle: "Rebar Weight Formula (D²/162) & Chart",
    description:
      "Understand how the civil engineering D²/162 formula works, plus a ready weight chart for 8 mm, 10 mm, 12 mm, 16 mm, 20 mm and 25 mm TMT bars per metre and 12 m rod.",
    excerpt:
      "Quick weight chart for 8 mm to 25 mm steel rebar per metre, per foot and per standard 12 m rod — plus why D²/162 works.",
    category: "construction",
    toolSlug: "rebar-weight-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 5,
    keyTakeaways: [
      "Unit weight in kg per metre = D² ÷ 162, where D is the bar diameter in millimetres.",
      "Unit weight in kg per foot = D² ÷ 533.",
      "Standard commercial TMT rebar bundles use 12 metre (≈ 39.4 ft) rods.",
      "Allow extra linear length for lap splices (typically 40–50 × bar diameter) and crank bends.",
    ],
    sections: [
      {
        heading: "Where the D²/162 formula comes from",
        paragraphs: [
          "The cross-sectional area of a round steel bar of diameter D (in mm) is π × D² ÷ 4 (in mm²). Convert mm² to m² by dividing by 1,000,000, then multiply by the density of mild/TMT steel (7,850 kg/m³).",
          "Simplifying (π ÷ 4) × 7,850 ÷ 1,000,000 gives 0.006165 × D², which is equal to D² ÷ 162.2 (universally rounded to D² ÷ 162 on construction sites).",
        ],
      },
      {
        heading: "Complete TMT rebar weight chart (standard 12 m rod)",
        paragraphs: [
          "Verify delivered steel weight against this nominal chart—reputable manufacturers keep rolling margin tolerances within IS 1786 limits.",
        ],
        table: {
          headers: ["Bar Size", "kg / metre", "kg / foot", "Weight of 12 m Rod"],
          rows: [
            ["8 mm", "0.395 kg/m", "0.120 kg/ft", "4.74 kg"],
            ["10 mm", "0.617 kg/m", "0.188 kg/ft", "7.41 kg"],
            ["12 mm", "0.889 kg/m", "0.271 kg/ft", "10.67 kg"],
            ["16 mm", "1.580 kg/m", "0.482 kg/ft", "18.96 kg"],
            ["20 mm", "2.469 kg/m", "0.753 kg/ft", "29.63 kg"],
            ["25 mm", "3.858 kg/m", "1.176 kg/ft", "46.30 kg"],
          ],
        },
      },
      {
        heading: "Worked example: counting rods per tonne",
        paragraphs: [
          "To estimate how many 12 m rods of 12 mm steel come in 1 metric tonne (1,000 kg): divide 1,000 by the weight of one rod (10.67 kg) → roughly 93 to 94 rods per tonne.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the weight of one 12 mm steel rod (12 m)?",
        a: "Using D² ÷ 162: (12 × 12 ÷ 162) × 12 = 10.67 kg per 12-metre rod.",
      },
      {
        q: "How do I calculate steel weight in kg per foot?",
        a: "Use D² ÷ 533 where D is the bar diameter in millimetres. For a 10 mm bar: 100 ÷ 533 = 0.188 kg per foot.",
      },
      {
        q: "Should I check delivered steel weight by weighbridge?",
        a: "Yes. For bulk orders, weighbridge weight cross-checked against rod count × nominal unit weight catches underweight rolling stock immediately.",
      },
    ],
  },
  {
    slug: "stair-riser-tread-dimensions-irc-nbc-guide",
    title: "Standard Stair Riser & Tread Dimensions: IRC (US) vs NBC (India) Code Guide",
    metaTitle: "Stair Riser & Tread Code (IRC vs NBC)",
    description:
      "Design safe, comfortable stairs using IRC residential limits, NBC India guidelines, Blondel's 2R+T comfort formula and the essential bottom-riser stringer adjustment.",
    excerpt:
      "Side-by-side comparison of residential stair riser heights, tread depths, widths and Blondel's comfort rule — plus how to avoid uneven steps.",
    category: "construction",
    toolSlug: "stair-stringer-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 6,
    keyTakeaways: [
      "Every riser in a flight must be identical — muscle memory makes even a 10 mm difference feel like a trip hazard.",
      "US IRC caps risers at 7.75 in (197 mm) with at least 10 in (254 mm) tread depth.",
      "India NBC residential guidance typically targets 150–190 mm risers and 250–300 mm treads.",
      "Blondel's comfort check (2R + T) should land between 600 and 640 mm (24 to 25 inches).",
    ],
    sections: [
      {
        heading: "Residential staircase code comparison",
        paragraphs: [
          "Exact limits depend on your local municipal code and whether the stair serves a private home, apartment common area or commercial exit. These baseline values cover typical single-family dwellings:",
        ],
        table: {
          headers: ["Dimension", "US (IRC Residential)", "India (NBC Residential)", "Comfortable Target"],
          rows: [
            ["Max riser height (R)", "7.75 in (197 mm)", "190 mm (7.5 in)", "170–185 mm (6.75–7.25 in)"],
            ["Min tread / going (T)", "10.0 in (254 mm)", "250 mm (9.8 in)", "260–280 mm (10.25–11 in)"],
            ["Min clear width", "36 in (914 mm)", "1,000 mm (39.4 in)", "1,000–1,200 mm"],
            ["Min headroom", "80 in (2,032 mm)", "2,200 mm (86.6 in)", "2,200+ mm"],
            ["Comfort rule (2R + T)", "24–25 in", "600–640 mm", "620–630 mm"],
          ],
        },
      },
      {
        heading: "Worked example: 10 ft (3,000 mm) floor-to-floor height",
        paragraphs: [
          "Divide total finished rise by your target riser: 3,000 ÷ 175 = 17.14 → round to 17 equal risers. Actual riser height = 3,000 ÷ 17 = 176.5 mm (6.95 in).",
          "Tread count is always one less than risers because the upper floor acts as the top step: 17 − 1 = 16 treads. At 270 mm tread depth, total horizontal run = 16 × 270 = 4,320 mm (4.32 m / 14.2 ft).",
          "Check Blondel's comfort rule: 2(176.5) + 270 = 623 mm — right in the ideal ergonomic zone.",
        ],
      },
      {
        heading: "The #1 DIY wooden stringer mistake",
        paragraphs: [
          "Always measure from finished lower floor to finished upper floor (including tile or hardwood thickness). On cut 2×12 timber stringers, trim one tread-board thickness off the bottom edge of the stringer so the first step matches every other riser once treads are installed.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many steps do I need for a 10 ft floor height?",
        a: "At a comfortable 7-inch (176 mm) riser height, a 10 ft (3,000 mm) rise needs 17 risers and 16 treads.",
      },
      {
        q: "Why does a staircase have one fewer tread than risers?",
        a: "Because the upper floor landing itself forms the top step surface.",
      },
      {
        q: "What is Blondel's rule for stairs?",
        a: "2 × Riser + Tread should equal roughly 24–25 inches (600–640 mm) to match a natural human walking stride comfortably.",
      },
    ],
  },
  {
    slug: "epoxy-resin-pour-depth-and-mixing-ratio-guide",
    title: "Epoxy Resin Pour Guide: Mix Ratios (1:1 vs 2:1), Depth Limits & Bubbles",
    metaTitle: "Epoxy Resin Ratios & Pour Depth Guide",
    description:
      "Calculate epoxy resin cleanly without sticky cures or overheating. Learn volume vs weight mixing, maximum single-pour depths and proven bubble-removal tips.",
    excerpt:
      "How to pick between tabletop and deep-pour epoxy, measure 1:1 vs 2:1 ratios accurately and pour crystal-clear layers without yellowing.",
    category: "hobby",
    toolSlug: "resin-epoxy-volume-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 6,
    keyTakeaways: [
      "Always match resin chemistry to pour thickness — pouring tabletop epoxy too deep causes overheating, cracking and yellowing.",
      "Never mix a 'by volume' resin using a kitchen weight scale (Part A and Part B have different densities).",
      "Add 5% to 10% extra resin to cover cup walls, stir sticks and thin edge absorption.",
      "Work in a dry room held steadily at 21–24°C (70–75°F) for fewest micro-bubbles.",
    ],
    sections: [
      {
        heading: "Tabletop vs casting vs deep-pour resin",
        paragraphs: [
          "Resin cures through an exothermic chemical reaction that generates heat. Thicker layers trap heat faster, which is why deep river-table epoxies cure much more slowly than thin coating resins:",
        ],
        table: {
          headers: ["Resin Type", "Max Single Layer", "Common Mix Ratio", "Full Cure"],
          rows: [
            ["Art / Tabletop coating", "3–6 mm (⅛–¼ in)", "1 : 1 by volume", "24–72 hrs"],
            ["Casting / craft resin", "12–25 mm (½–1 in)", "2 : 1 or 3 : 1", "24–48 hrs"],
            ["Deep-pour river table", "50 mm (2 in)", "2 : 1 or 3 : 1", "48–72 hrs (7d full)"],
          ],
        },
      },
      {
        heading: "Worked volume example",
        paragraphs: [
          "For a 60 × 30 cm tray poured 5 mm (0.5 cm) deep: volume = 60 × 30 × 0.5 = 900 cm³ (900 ml). Add 10% mixing cup loss → 990 ml total.",
          "With a 1 : 1 volume resin, mix 495 ml Part A + 495 ml Part B. Stir slowly for 3–5 minutes scraping the cup walls, transfer to a second clean cup, and stir 1 more minute before pouring.",
        ],
      },
      {
        heading: "Avoiding sticky uncured patches",
        paragraphs: [
          "Soft or tacky epoxy almost always traces back to inaccurate ratio measuring, unmixed resin clinging to the cup corners, cold room temperatures below 18°C (65°F), or high ambient humidity.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I measure a 1:1 volume epoxy by weight?",
        a: "No — resin and hardener densities differ, so equal weights give the wrong chemical ratio and can leave the surface permanently sticky. Always follow the bottle label.",
      },
      {
        q: "Why did my deep epoxy pour smoke or crack?",
        a: "You exceeded the maximum single-layer thickness for that formula, triggering runaway exothermic heat. Pour thicker molds in multiple thin layers or switch to a deep-pour epoxy.",
      },
      {
        q: "How do I pop surface bubbles safely?",
        a: "Pass a heat gun or small propane torch lightly 15–20 cm above the wet surface while keeping it constantly moving. Never dwell in one spot.",
      },
    ],
  },
  {
    slug: "3d-printing-filament-cost-and-length-guide",
    title: "3D Printing Filament Guide: Metres per 1 kg Spool & True Print Cost Formula",
    metaTitle: "3D Print Filament Length & Cost Guide",
    description:
      "Calculate how many metres are in a 1 kg PLA, PETG, ABS or TPU spool, estimate electricity and failure overhead, and price customer 3D prints accurately.",
    excerpt:
      "Density and length chart for 1 kg 1.75 mm spools (PLA, PETG, ABS, TPU), plus a practical pricing formula for hobbyists and print shops.",
    category: "hobby",
    toolSlug: "3d-printing-filament-calculator",
    authorSlug: "praveen-nath",
    reviewerSlug: "swati-sain",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 5,
    keyTakeaways: [
      "Filament length depends on material density — a 1 kg spool of lighter ABS holds ~50–60 m more filament than PLA.",
      "True print cost includes filament, electricity, failure/purge buffer (~10–15%), wear and labor.",
      "Weigh leftover spools and subtract the empty spool weight (often 180–250 g) before starting long overnight prints.",
    ],
    sections: [
      {
        heading: "Approximate length per 1 kg spool (1.75 mm filament)",
        paragraphs: [
          "Slicers estimate grams reliably, while remaining spool length varies with polymer density. Use these approximate values for quick checks:",
        ],
        table: {
          headers: ["Material", "Density (g/cm³)", "Approx. Length / 1 kg (1.75 mm)", "Typical Bed Temp"],
          rows: [
            ["PLA", "1.24", "~335 m", "55–65°C"],
            ["PETG", "1.27", "~327 m", "70–85°C"],
            ["ABS", "1.04", "~399 m", "95–110°C"],
            ["ASA", "1.07", "~388 m", "95–110°C"],
            ["TPU (95A)", "1.21", "~343 m", "40–60°C"],
          ],
        },
      },
      {
        heading: "Worked cost example (150 g PLA part, 5-hour print)",
        paragraphs: [
          "Assume a 1 kg PLA spool costs $20 (or ₹1,200). Material cost = 0.15 × $20 = $3.00 (₹180). Average printer draw (~0.12 kW) × 5 hours = 0.6 kWh (roughly $0.10 or ₹5).",
          "Add a 15% failure/purge/support margin on direct cost ($3.10 × 1.15 ≈ $3.57). For commercial orders, add machine depreciation (e.g., $0.30–$0.60/hr), post-processing labor and profit margin on top.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many metres are in a 1 kg spool of 1.75 mm PLA?",
        a: "Approximately 330 to 335 metres at a density of 1.24 g/cm³.",
      },
      {
        q: "Why do my print cost estimates always come out too low?",
        a: "Most beginners forget failed prints, multicolor purge towers, nozzle/belt wear, electricity and the time spent removing supports and packing orders.",
      },
      {
        q: "How do I know if a partial spool can finish my print?",
        a: "Weigh the spool on a digital kitchen scale, subtract the empty spool weight (commonly 180–250 g), and keep at least a 20 g safety buffer above your slicer estimate.",
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((guide) => guide.slug === slug);

export const guidesByAuthor = (authorSlug: string) =>
  guides.filter((guide) => guide.authorSlug === authorSlug || guide.reviewerSlug === authorSlug);
