export default function BookPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "60px 20px",
        background:
          "radial-gradient(900px 400px at 50% 0%, rgba(0,0,0,0.06), rgba(255,255,255,0) 60%)",
      }}
    >
      <div style={{ maxWidth: 920, margin: "0 auto" }}>
        {/* Card */}
        <section
          style={{
            background: "#fff",
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: 20,
            boxShadow: "0 18px 50px rgba(0,0,0,0.10)",
            padding: "34px 34px 26px",
          }}
        >
          <div style={{ display: "flex", gap: 18, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ minWidth: 260, flex: 1 }}>
              <h1 style={{ fontSize: 44, lineHeight: 1.05, margin: 0 }}>
                Геометрия 8 класс
              </h1>
              <div style={{ fontSize: 20, marginTop: 8, fontWeight: 600 }}>
                Мерзляк, Поляков
              </div>

              <p style={{ marginTop: 16, fontSize: 16, opacity: 0.8, maxWidth: 520 }}>
                Выберите параграф, чтобы перейти к задачам и решениям.
              </p>
            </div>

            {/* Right small info */}
            <div
              style={{
                borderRadius: 16,
                border: "1px solid rgba(0,0,0,0.08)",
                background: "rgba(0,0,0,0.02)",
                padding: "14px 16px",
                minWidth: 240,
              }}
            >
              <div style={{ fontSize: 13, letterSpacing: "0.02em", opacity: 0.7 }}>
                Статус проекта
              </div>
              <div style={{ marginTop: 6, fontSize: 14 }}>
                Параграфы добавляются постепенно.
              </div>
            </div>
          </div>

          <hr style={{ margin: "18px 0 16px", border: "none", borderTop: "1px solid rgba(0,0,0,0.08)" }} />

          <h2 style={{ margin: "0 0 12px", fontSize: 18, opacity: 0.85 }}>
            Параграфы
          </h2>

          {/* Paragraph buttons */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href="/books/merzlyak-8/paragraph-1" style={btnStyle}>
              §1. Многоугольники
            </a>

            <a href="/books/merzlyak-8/paragraph-2" style={btnStyle}>
              §2. Четырёхугольники
            </a>
          </div>

          <div style={{ marginTop: 18, fontSize: 13, opacity: 0.7 }}>
            Совет: если ссылка ведёт на пустую страницу — значит этот параграф ещё не заполнен.
          </div>
        </section>
      </div>
    </main>
  );
}

const btnStyle: React.CSSProperties = {
  display: "inline-block",
  padding: "12px 14px",
  borderRadius: 14,
  border: "1px solid rgba(0,0,0,0.10)",
  background: "rgba(0,0,0,0.03)",
  textDecoration: "none",
  color: "inherit",
  fontSize: 15,
  fontWeight: 600,
};
