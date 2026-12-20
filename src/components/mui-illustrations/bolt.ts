import { MuiIllustration } from "./illustration";

class MuiIllustrationBolt extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M14.92 32.632q-.375.479-.814.582-.44.115-.8-.078-.35-.18-.491-.607-.143-.426.064-1.007l3.784-10.267H9.147q-.465 0-.775-.285a1 1 0 0 1-.31-.749q0-.465.375-.942L21.08 3.368q.375-.479.814-.582.438-.116.788.078.361.18.503.607.142.426-.064 1.007l-3.784 10.268h7.516q.478 0 .775.297.31.283.31.736 0 .465-.375.942zm.749-3.77-.607-.233 8.743-11.52h-8.123l4.649-9.957.607.22-8.743 11.52h8.136z";
}

if (!customElements.get("mui-illustration-bolt")) {
  customElements.define("mui-illustration-bolt", MuiIllustrationBolt);
}
