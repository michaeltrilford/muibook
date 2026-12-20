import { MuiIllustration } from "./illustration";

class MuiIllustrationTasks extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M8.377 33.257q-2.73 0-4.182-1.452-1.452-1.436-1.452-4.15V8.345q0-2.714 1.452-4.15 1.453-1.452 4.182-1.452h19.247q2.73 0 4.181 1.452 1.452 1.436 1.452 4.15v19.31q0 2.714-1.452 4.15-1.452 1.452-4.181 1.452zm.447-4.117h18.353q.957 0 1.452-.48.51-.477.51-1.5V8.856q0-1.02-.51-1.5-.495-.495-1.452-.495H8.824q-.958 0-1.469.495-.494.48-.494 1.5v18.306q0 1.02.494 1.5.51.479 1.469.479m7.516-3.543q-.495 0-.91-.224a3.3 3.3 0 0 1-.765-.654l-3.56-4.277q-.494-.606-.494-1.23 0-.685.495-1.18t1.18-.495q.415 0 .735.176.335.16.638.542l2.65 3.272 5.729-9.224q.59-.958 1.484-.958a1.8 1.8 0 0 1 1.197.447q.527.43.527 1.133 0 .287-.112.59a2.8 2.8 0 0 1-.303.59l-6.863 10.582q-.59.91-1.628.91";
}

if (!customElements.get("mui-illustration-tasks")) {
  customElements.define("mui-illustration-tasks", MuiIllustrationTasks);
}
