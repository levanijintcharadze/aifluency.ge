/**
 * რამდენიმე გვერდზე განმეორებადი Tailwind-ის კლასები.
 * გამოყენება: <li class={ui.card}> ან class:list={[ui.meta, 'mt-0']}.
 */
export const ui = {
  /** ტექსტის სვეტის სიგანე (კითხვისთვის მოსახერხებელი) */
  prose: 'max-w-measure',
  /** ბარათების ბადე */
  cards: 'grid list-none grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4 p-0',
  /** მინის ბარათი, მაუსის მიტანისას ოდნავ იწევა. შიდა დაშორება (p-5 ან სხვა) ცალკე ემატება. */
  card:
    'glass glass-shadow rounded-card border border-(--glass-border) transition-[translate,box-shadow] duration-200 ease-[ease] hover:-translate-y-0.5 hover:[box-shadow:inset_0_1px_0_var(--glass-highlight),0_16px_40px_rgb(15_42_77/0.12)]',
  /** ბარათის სათაური (h2 ან h3) */
  cardTitle: 'mt-0 text-[1.15rem]',
  /** მეორადი ტექსტი: თარიღი, შენიშვნა */
  meta: 'text-[0.95rem] text-muted',
  /** თემის იარლიყი */
  tag: 'inline-block rounded-full border border-border px-[0.6rem] py-[0.1rem] text-[0.85rem]',
} as const;
