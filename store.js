var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var store = { chatData: [] };
function updateData(data) {
    store.chatData = typeof data === "function" ? data(store.chatData) : data;
}
updateData(["hi"]);
console.log(store.chatData); // ["hi"]
updateData(function (prev) { return __spreadArray(__spreadArray([], prev, true), ["how are you "], false); });
console.log(store.chatData); // ["hi", "how are you "]
