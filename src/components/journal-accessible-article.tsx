const SOAP_BUBBLES_TITLE = "The Hidden Geometry of Soap Bubbles";

export function hasAccessibleJournalArticle(title: string): boolean {
  return title === SOAP_BUBBLES_TITLE;
}

export function JournalAccessibleArticle({ title }: { title: string }) {
  if (!hasAccessibleJournalArticle(title)) return null;

  return (
    <section
      id="accessible-journal"
      className="scroll-mt-20 border-y border-border bg-surface-soft py-16 lg:py-24"
      aria-labelledby="accessible-journal-heading"
    >
      <div className="mx-auto max-w-5xl px-6">
        <header className="border-b border-ink pb-8">
          <p className="eyebrow text-primary">Accessible HTML edition</p>
          <h2 id="accessible-journal-heading" className="display mt-3 text-4xl text-ink sm:text-5xl">
            The Hidden Geometry of Soap Bubbles
          </h2>
          <p className="mt-5 max-w-[70ch] text-base leading-8 text-ink/75">
            A soap bubble looks simple, but its shape reveals a powerful rule:
            nature often settles into the arrangement that uses the least energy.
            Surface tension pulls the soap film inward while the air inside pushes
            outward. When those forces balance, a round bubble forms.
          </p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="h-fit border-l-4 border-primary bg-paper p-6">
            <p className="eyebrow text-primary">Core idea</p>
            <p className="mt-4 font-serif text-2xl leading-snug text-ink">
              For a fixed volume, a sphere encloses the most space with the least
              possible surface area.
            </p>
          </aside>

          <div className="space-y-10">
            <section aria-labelledby="why-round-wins">
              <h3 id="why-round-wins" className="font-serif text-3xl text-ink">Why round wins</h3>
              <p className="mt-4 leading-7 text-ink/75">
                Molecules in a soap film attract one another. At the surface, that
                attraction behaves like a stretched skin called surface tension.
                The film continually tries to shrink. A sphere is the shape that
                lets it enclose the bubble&apos;s air with the smallest surface.
              </p>
              <ol className="mt-7 space-y-6 border-t border-border pt-6">
                <li className="grid gap-3 sm:grid-cols-[2.5rem_1fr]">
                  <span className="font-mono text-sm text-primary">01</span>
                  <div><h4 className="font-serif text-xl text-ink">Least surface, most space</h4><p className="mt-2 leading-7 text-ink/70">For a fixed amount of enclosed air, the sphere uses less film than any other shape.</p></div>
                </li>
                <li className="grid gap-3 sm:grid-cols-[2.5rem_1fr]">
                  <span className="font-mono text-sm text-primary">02</span>
                  <div><h4 className="font-serif text-xl text-ink">Pressure balances pull</h4><p className="mt-2 leading-7 text-ink/70">Air pressure pushes outward while surface tension pulls inward. Smaller bubbles have greater internal pressure than larger bubbles.</p></div>
                </li>
                <li className="grid gap-3 sm:grid-cols-[2.5rem_1fr]">
                  <span className="font-mono text-sm text-primary">03</span>
                  <div><h4 className="font-serif text-xl text-ink">Clusters negotiate shared walls</h4><p className="mt-2 leading-7 text-ink/70">Touching bubbles share a film to reduce total surface area. Where three films meet, they usually form angles close to 120 degrees.</p></div>
                </li>
              </ol>
            </section>

            <section aria-labelledby="bubble-colors">
              <h3 id="bubble-colors" className="font-serif text-3xl text-ink">What the colors mean</h3>
              <p className="mt-4 leading-7 text-ink/75">
                A soap film is only a thin layer of water between soap molecules.
                Light reflects from both its outer and inner surfaces. Those
                reflections reinforce or cancel different wavelengths, producing
                shifting colors. As liquid drains and the film thickness changes,
                the color pattern changes too.
              </p>
            </section>
          </div>
        </div>

        <section className="mt-16 border-t border-ink pt-10" aria-labelledby="observe-geometry">
          <p className="eyebrow text-primary">Observation activity</p>
          <h3 id="observe-geometry" className="display mt-3 text-4xl text-ink">
            Watch geometry assemble itself
          </h3>
          <p className="mt-5 max-w-[70ch] leading-7 text-ink/75">
            This is an observation, not a competition. Make a small cluster and
            record how its shapes, shared walls, and junctions change.
          </p>

          <div className="mt-9 grid gap-8 lg:grid-cols-2">
            <div>
              <h4 className="font-serif text-2xl text-ink">Materials</h4>
              <ul className="mt-4 ml-5 list-disc space-y-2 text-ink/75">
                <li>a shallow plate;</li>
                <li>one-half cup of water;</li>
                <li>one tablespoon of dish soap;</li>
                <li>a clean drinking straw; and</li>
                <li>a towel for spills.</li>
              </ul>
            </div>
            <aside className="border-l-4 border-primary bg-paper p-6" aria-label="Safety note">
              <h4 className="font-serif text-2xl text-ink">Safety</h4>
              <p className="mt-3 leading-7 text-ink/75">
                Use a clean straw. Blow out gently; never inhale through the straw
                or drink the solution. Wipe spills promptly. Younger students
                should work with adult supervision.
              </p>
            </aside>
          </div>

          <h4 className="mt-10 font-serif text-2xl text-ink">Method</h4>
          <ol className="mt-5 ml-5 list-decimal space-y-3 text-ink/75">
            <li>Mix one tablespoon of dish soap into one-half cup of water without making foam.</li>
            <li>Spread a thin film of the solution across the plate.</li>
            <li>Dip one end of the straw in the solution and gently blow one bubble.</li>
            <li>Add two or three bubbles and watch how the shared walls change.</li>
            <li>Sketch the cluster and mark the places where three films meet.</li>
          </ol>

          <div className="mt-10 overflow-x-auto border border-border bg-paper">
            <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
              <caption className="border-b border-border px-5 py-4 text-left font-serif text-xl text-ink">
                Bubble-cluster observation record
              </caption>
              <thead className="bg-ink text-paper">
                <tr><th scope="col" className="px-4 py-3">Stage</th><th scope="col" className="px-4 py-3">Shape noticed</th><th scope="col" className="px-4 py-3">Shared walls</th><th scope="col" className="px-4 py-3">Junctions</th></tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ["One bubble", "Record the outline", "None expected", "Record what you see"],
                  ["Two bubbles", "Compare both outlines", "Describe the shared film", "Record what you see"],
                  ["Small cluster", "Sketch the cluster", "Count or describe them", "Mark three-film meetings"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <th scope="row" className="px-4 py-4 font-semibold text-ink">{row[0]}</th>
                    {row.slice(1).map((cell, index) => <td key={`${row[0]}-${index}`} className="px-4 py-4 text-ink/70">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </section>
  );
}
