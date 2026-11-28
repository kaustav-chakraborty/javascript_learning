const planIds = ['GOLD', 'SILVER', 'BRONZE'];

async function deletePlan(id: string) {
  await new Promise(r => setTimeout(r, 100));
  console.log(`deleted ${id}`);
}

async function cleanup() {
  planIds.forEach(async id => {
    await deletePlan(id);
  });
  console.log('cleanup done');
}

cleanup();