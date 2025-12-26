import Image from "next/image";

export default function Task11Page() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px" }}>
      <h1>Задача 1.1</h1>

      <h3>Условие</h3>
      <Image
        src="/content/merzlyak-8/paragraph-1/task-1-1/statement.jpg"
        alt="Условие задачи 1.1"
        width={900}
        height={300}
        style={{ width: "100%", height: "auto", borderRadius: 8 }}
      />

      <h3 style={{ marginTop: 24 }}>Решение</h3>
      <Image
        src="/content/merzlyak-8/paragraph-1/task-1-1/solution.jpg"
        alt="Решение задачи 1.1"
        width={900}
        height={1200}
        style={{ width: "100%", height: "auto", borderRadius: 8 }}
      />

      <h3 style={{ marginTop: 24 }}>Ответ</h3>
      <p>
        1) 540° <br />
        2) 1080° <br />
        3) 3960°
      </p>
    </main>
  );
}
