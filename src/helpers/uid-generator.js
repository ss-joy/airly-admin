export function generateUniqueId(list) {
  const nums = list.map((e) => e.id);
  const id = nums.length === 0 ? 1 : Math.max(...nums) + 1;
  return id;
}
