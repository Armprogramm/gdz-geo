import Image from "next/image";

export default function Task13Page() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px" }}>
      <h1>Задача 1.3</h1>

      <div style={{ margin: "12px 0 24px", display: "flex", gap: 12 }}>
        <a href="/books/merzlyak-8/paragraph-1">← К параграфу</a>
        <a href="/books/merzlyak-8/paragraph-1/task-1-3">← Предыдущая</a>
      </div>

      <h3>Условие</h3>
      <Image
        src="/content/merzlyak-8/paragraph-1/task-1-3/statement.jpg"
        alt="Условие задачи 1.3"
        width={900}
        height={300}
        style={{ width: "100%", height: "auto", borderRadius: 8 }}
      />

      <h3 style={{ marginTop: 24 }}>Решение</h3>
      <Image
        src="/content/merzlyak-8/paragraph-1/task-1-3/solution.jpg"
        alt="Решение задачи 1.3"
        width={900}
        height={1200}
        style={{ width: "100%", height: "auto", borderRadius: 8 }}
      />

      <h3 style={{ marginTop: 24 }}>Ответ</h3>
      <p>— см. решение на фото</p>
    </main>
  );
}
