import JsonLd from "./JsonLd";

export default function Faq({ tittel, items }: { tittel: string; items: { q: string; a: string }[] }) {
  return (
    <div className="wrap faq-rad">
      <h2>{tittel}</h2>
      <div className="faq">
        {items.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        }}
      />
    </div>
  );
}
