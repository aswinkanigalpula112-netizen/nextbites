export type Recipe = {
  id: string;
  title: string;
  description: string;
  cuisine: string;
  minutes: number;
  emoji: string;
  color: string;
};

export const recipes: Recipe[] = [
  { id: "lemony-orzo", title: "Lemony orzo with greens", description: "A bright, one-pan bowl with spinach, peas, and a little parmesan.", cuisine: "Mediterranean", minutes: 25, emoji: "🍋", color: "lemon" },
  { id: "crispy-chickpeas", title: "Crispy chickpea tacos", description: "Smoky roasted chickpeas tucked into warm tortillas with crunchy slaw.", cuisine: "Mexican-inspired", minutes: 30, emoji: "🌮", color: "tomato" },
  { id: "miso-noodles", title: "Ginger miso noodles", description: "Chewy noodles, silky sesame sauce, and fresh scallions.", cuisine: "Japanese-inspired", minutes: 20, emoji: "🍜", color: "sage" },
  { id: "berry-pancakes", title: "Blueberry oat pancakes", description: "Soft, golden pancakes with juicy berries and maple on top.", cuisine: "Breakfast", minutes: 18, emoji: "🥞", color: "blueberry" },
  { id: "green-goddess-bowl", title: "Green goddess grain bowl", description: "Crisp cucumber, herby dressing, and warm grains in every forkful.", cuisine: "Fresh & easy", minutes: 35, emoji: "🥑", color: "mint" },
  { id: "tomato-toast", title: "Whipped ricotta tomato toast", description: "Creamy ricotta and sweet tomatoes on thick, toasted sourdough.", cuisine: "Lunch", minutes: 15, emoji: "🍅", color: "peach" },
];
