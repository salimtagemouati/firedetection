export function TrainingDatasetInfo() {
  return (
    <section id="results" className="scroll-mt-20 space-y-5 rounded-xl border border-slate-700 bg-white/5 p-6 text-slate-300">
      <h2 className="text-xl font-semibold text-white">Capstone results</h2>
      <p>The final dataset (version 4) contained 12,553 labeled images. These results come from the capstone report.</p>
      <dl className="divide-y divide-slate-700">
        {Object.entries({"Precision":"77.0%", "Recall":"57.6%", "mAP@50":"59.3%"}).map(([metric,value]) =>
          <div key={metric} className="flex justify-between py-3">
            <dt>{metric}</dt><dd className="font-semibold tabular-nums text-white">{value}</dd>
          </div>
        )}
      </dl>
      <p>The model missed some fires in the evaluation. An empty prediction does not establish that an area is safe.</p>
    </section>
  );
}
