"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const planIds = ['GOLD', 'SILVER', 'BRONZE'];
async function deletePlan(id) {
    await new Promise(r => setTimeout(r, 100));
    console.log(`deleted ${id}`);
}
async function cleanup() {
    planIds.forEach(async (id) => {
        await deletePlan(id);
    });
    console.log('cleanup done');
}
cleanup();
//# sourceMappingURL=demo2.js.map