interface Store {
  chatData: string[];
}

const store: Store = { chatData: [] };

function updateData(data: any): void {
  store.chatData = typeof data === "function" ? data(store.chatData) : data;
}

updateData(["hi"]);
console.log(store.chatData); // ["hi"]

updateData((prev: string[]) => [...prev, "how are you "]);
console.log(store.chatData); // ["hi", "how are you "]
