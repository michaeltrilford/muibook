import { MuiIcon } from "./shared/icon";

class MuiIconFolderFill extends MuiIcon {
  constructor() {
    super(
      "M2.743 25.979v-9.892h30.514v9.892q0 2.227-1.166 3.407-1.166 1.191-3.249 1.192H7.368q-2.24 0-3.433-1.192-1.191-1.18-1.192-3.407m0-12.067v-3.904q0-2.214 1.166-3.394 1.179-1.192 3.21-1.192h3.669q.747 0 1.27.105.538.091.983.328.445.222.957.615l.668.524q.615.485 1.153.682.55.195 1.31.196h11.503q2.227 0 3.42 1.193 1.206 1.191 1.205 3.406v1.441z",
    );
  }
}

if (!customElements.get("mui-icon-folder-fill")) {
  customElements.define("mui-icon-folder-fill", MuiIconFolderFill);
}
