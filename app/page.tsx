import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "48px 20px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div style={{ width: "100%", maxWidth: 960 }}>
        {/* Карточка с текстом */}
        <section
          style={{
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: 16,
            padding: "28px 28px",
            background: "#fff",
            boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
          }}
        >
          <h1 style={{ margin: 0, fontSize: 40, lineHeight: 1.15 }}>
            Геометрия — 8 класс
          </h1>

          <p style={{ marginTop: 10, marginBottom: 0, fontSize: 16, opacity: 0.8 }}>
            Решения задач по учебнику <b>Мерзляк, Поляков</b> с подробными объяснениями и разбором по шагам.
          </p>

          <div style={{ marginTop: 18 }}>
            <h2 style={{ margin: "0 0 8px 0", fontSize: 18 }}>Учебник</h2>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              <li>Геометрия 8 класс — Мерзляк, Поляков</li>
            </ul>

            <p style={{ marginTop: 14, marginBottom: 0, opacity: 0.65 }}>
              Проект в разработке. Задачи добавляются постепенно.
            </p>
          </div>
        </section>

        {/* Кликабельная обложка */}
        <section
          style={{
            marginTop: 28,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Link
            href="/books/merzlyak-8"
            style={{
              display: "inline-block",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                borderRadius: 18,
                overflow: "hidden",
                boxShadow: "0 14px 40px rgba(0,0,0,0.18)",
                border: "1px solid rgba(0,0,0,0.08)",
                cursor: "pointer",
                transition: "transform 0.15s ease, box-shadow 0.15s ease",
              }}
              title="Открыть ГДЗ"
            >
              <Image
                // ВАЖНО: путь должен совпадать с твоим файлом в public/
                // Пример: public/content/merzlyak-8/book.jpg
                src="/content/merzlyak-8/book.jpg"
                alt="Геометрия 8 класс — Мерзляк, Поляков (обложка)"
                width={300}
                height={420}
                priority
              />
            </div>

            <div
              style={{
                textAlign: "center",
                marginTop: 10,
                fontSize: 14,
                opacity: 0.8,
              }}
            >
              Нажми на учебник, чтобы открыть ГДЗ
            </div>
          </Link>
        </section>
      </div>
    </main>
  );
}
