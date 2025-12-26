export default function ParagraphPage() {
  const tasks = [
    { num: "1.1", slug: "task-1-1" },
    { num: "1.2", slug: "task-1-2" },
    { num: "1.3", slug: "task-1-3" },
    { num: "1.4", slug: "task-1-4" },
    { num: "1.5", slug: "task-1-5" },
    { num: "1.6", slug: "task-1-6" },
    { num: "1.7", slug: "task-1-7" },
    { num: "1.8", slug: "task-1-8" },
    { num: "1.9", slug: "task-1-9" },
    { num: "1.10", slug: "task-1-10" },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "60px 20px",
        background:
          "radial-gradient(900px 400px at 50% 0%, rgba(0,0,0,0.06), rgba(255,255,255,0) 60%)",
      }}
    >
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        {/* Top actions */}
        <div style={{ marginBottom: 14 }}>
          <a href="/books/merzlyak-8" style={backStyle}>
            ← Назад к учебнику
          </a>
        </div>

        {/* Card */}
        <section style={cardStyle}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ minWidth: 260 }}>
              <h1 style={{ margin: 0, fontSize: 38, lineHeight: 1.05 }}>
                §1. Многоугольники
              </h1>
              <p style={{ marginTop: 10, marginBottom: 0, opacity: 0.75, fontSize: 16 }}>
                Выберите номер задачи — откроется страница с условием и фото решения.
              </p>
            </div>

            <div style={infoStyle}>
              <div style={{ fontSize: 13, opacity: 0.7 }}>Подсказка</div>
              <div style={{ marginTop: 6, fontSize: 14 }}>
                Если по задаче нет фото — просто добавь в{" "}
                <code style={codeStyle}>public/content/...</code>
              </div>
            </div>
          </div>

          <hr
            style={{
              margin: "18px 0 16px",
              border: "none",
              borderTop: "1px solid rgba(0,0,0,0.08)",
            }}
          />

          <h2 style={{ margin: "0 0 12px", fontSize: 18, opacity: 0.85 }}>Задачи</h2>

          {/* Task grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
              gap: 10,
            }}
          >
            {tasks.map((t) => (
              <a
                key={t.slug}
                href={`/books/merzlyak-8/paragraph-1/${t.slug}`}
                style={taskBtnStyle}
              >
                <div style={{ fontSize: 13, opacity: 0.7 }}>Задача</div>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{t.num}</div>
              </a>
            ))}
          </div>

          <div style={{ marginTop: 18, fontSize: 13, opacity: 0.7 }}>
            Добавляй задачи постепенно — список уже готов до 1.10.
          </div>
        </section>
      </div>
    </main>
  );
}

const cardStyle: React.CSSProperties = {
  background: "#fff",
  border: "1px solid rgba(0,0,0,0.08)",
  borderRadius: 20,
  boxShadow: "0 18px 50px rgba(0,0,0,0.10)",
  padding: "28px 28px 22px",
};

const backStyle: React.CSSProperties = {
  display: "inline-block",
  textDecoration: "none",
  color: "inherit",
  padding: "10px 12px",
  borderRadius: 12,
  border: "1px solid rgba(0,0,0,0.10)",
  background: "rgba(0,0,0,0.03)",
  fontWeight: 600,
};

const infoStyle: React.CSSProperties = {
  borderRadius: 16,
  border: "1px solid rgba(0,0,0,0.08)",
  background: "rgba(0,0,0,0.02)",
  padding: "14px 16px",
  minWidth: 260,
};

const taskBtnStyle: React.CSSProperties = {
  display: "block",
  textDecoration: "none",
  color: "inherit",
  borderRadius: 16,
  border: "1px solid rgba(0,0,0,0.10)",
  background: "rgba(0,0,0,0.03)",
  padding: "14px 14px",
  transition: "transform 120ms ease",
};

const codeStyle: React.CSSProperties = {
  padding: "2px 6px",
  borderRadius: 8,
  background: "rgba(0,0,0,0.06)",
  border: "1px solid rgba(0,0,0,0.10)",
};
